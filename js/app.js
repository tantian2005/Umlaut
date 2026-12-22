/* App shell: data index, routing, views */
(function () {
  'use strict';
  var VERSION = '0.7.12';   // shown in settings; raise it with each release (sw.js CACHE separately)
  G.VERSION = VERSION;
  var S = G.store, esc = G.esc, ICON = G.ICON, t = G.t;
  var view = document.getElementById('view');
  var topbar = document.getElementById('topbar');
  var rail = document.getElementById('rail');
  var sheetRoot = document.getElementById('sheet-root');

  // ---------- data index ----------
  function hash(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }
  var unitById = {}, itemIndex = {};
  (window.GRAMMATIK_UNITS || []).forEach(function (u) { unitById[u.id] = u; });
  (window.GRAMMATIK_EXTEND || []).forEach(function (x) { if (unitById[x.id]) unitById[x.id].ex = unitById[x.id].ex.concat(x.ex); });
  // chapters (Goethe course levels) define the order of the path
  var chapters = (window.GRAMMATIK_CHAPTERS || []).map(function (c) {
    return { id: c.id, level: c.level, title: c.title, goal: c.goal, units: c.units.map(function (id) { return unitById[id]; }).filter(Boolean) };
  });
  var units = [];
  chapters.forEach(function (c) { c.units.forEach(function (u) { u.ch = c.id; units.push(u); }); });
  (window.GRAMMATIK_UNITS || []).forEach(function (u) { if (!u.ch) { u.ch = u.level; units.push(u); } });
  var TIPS_PLUS = window.GRAMMATIK_TIPS_PLUS || {};
  G.TIPS_PLUS_IDS = TIPS_PLUS;
  units.forEach(function (u) { if (TIPS_PLUS[u.id] && !u._plus) { u.tip += TIPS_PLUS[u.id]; u._plus = true; } });
  var chapterById = {};
  chapters.forEach(function (c) { chapterById[c.id] = c; });
  units.forEach(function (u) {
    u.ids = u.ex.map(function (ex) {
      var key = ex.t + '|' + (ex.q || ex.a || '') + '|' + (ex.pairs ? ex.pairs.map(function (p) { return p.join('='); }).join(';') : '');
      var id = u.id + ':' + hash(key);
      while (itemIndex[id]) id += 'x';
      itemIndex[id] = { unit: u, ex: ex };
      // English written next to the item (fix.js) instead of in en/*.js
      if (ex.en) { (G.EN = G.EN || { units: {}, items: {}, words: {} }).items[id] = ex.en; delete ex.en; }
      return id;
    });
  });
  // English interface: explanations, meanings, notes and grammar pages from js/data/en/*.js replace the Chinese ones.
  // Keyed by unit id and item id; whatever has no English yet is left out rather than shown in Chinese.
  if (G.i18n.lang() === 'en') applyEnglish(G.EN || { units: {}, items: {}, words: {} });
  function applyEnglish(EN) {
    var why = {}, sent = {}, notes = {};
    units.forEach(function (u) {
      var x = EN.units[u.id] || {};
      u.zh = x.zh || '';
      u.tip = x.tip ? x.tip + (x.plus || '') : u.tip;
      if (u.cPrompt) u.cPrompt = x.cPrompt || u.cPrompt;
      u.ids.forEach(function (id) {
        var ex = itemIndex[id].ex, y = EN.items[id] || {};
        var full = ex.t === 'm' ? '' : G.fullSentence(ex);
        ['e', 'zh', 'p', 'h'].forEach(function (k) { if (y[k] != null) ex[k] = y[k]; else if (k !== 'p' && k !== 'h') delete ex[k]; });
        if (y.pairs) {
          // the translated side is not German: the matching exercise must not read it aloud
          ex.notDe = {};
          y.pairs.forEach(function (p, i) { p.forEach(function (s, j) { if (/[㐀-鿿]/.test(ex.pairs[i][j])) ex.notDe[s] = true; }); });
          ex.pairs = y.pairs;
        }
        if (y.w && ex.t === 'c') why[ex.q + '|' + ex.o[0]] = y.w;
        if (y.s && full) sent[full] = y.s;
        if (y.n && ex.t === 'm') notes[(ex.p || '') + '|' + ex.pairs[0][0]] = y.n;
      });
    });
    G.WHY = why; G.SENT_ZH = sent; G.MATCH_NOTES = notes;
    G.vocab.list.forEach(function (w) { w.zh = EN.words[w.id] || ''; });
  }

  // dictation: every complete single sentence of the bank (5–16 words, C1 up to 24, A1/A2 only 3–8), once each.
  // Stored as its own item (":d") so its review schedule is separate from the original exercise.
  var dictSeen = {};
  units.forEach(function (u) {
    u.dIds = [];
    u.ids.forEach(function (id) {
      var ex = itemIndex[id].ex;
      if (ex.t === 'm') return;
      var s = ex.t === 'o' ? ex.a : G.fullSentence(ex);
      if (!s || dictSeen[s] || !/[.!?]$/.test(s) || /[–—…()=]/.test(s) || /[.!?]\s+\S/.test(s)) return;
      var words = s.split(/\s+/).length;
      var aLv = /^A/.test(u.level);
      if (words < (aLv ? 3 : 5) || words > (u.level === 'C1' ? 24 : aLv ? 8 : 16)) return;
      dictSeen[s] = true;
      var did = id + ':d';
      itemIndex[did] = { unit: u, ex: { t: 'd', a: s, src: id, e: ex.e, zh: ex.t === 'o' ? ex.zh : undefined } };
      u.dIds.push(did);
    });
  });
  G.units = units;
  G.itemIndex = itemIndex;

  // word cards: one per exam word ("w:" + lemma), stored in items like exercises but kept apart
  // (not in itemIndex: no mistake notebook, stats or general review; they have their own sessions)
  var PLURAL = {};
  String(window.GRAMMATIK_PLURALS || '').split('\n').forEach(function (l) {
    var k = l.indexOf(':');
    if (k > 0) { var v = l.slice(k + 1).trim(); PLURAL[l.slice(0, k).trim()] = v === '-' ? null : v.split(';'); }
  });
  var cardIndex = {}, cardIds = [], cardUnits = {};
  G.vocab.list.forEach(function (w) {
    var u = cardUnits[w.lv] || (cardUnits[w.lv] = { id: 'words', title: t('Wortkarten'), level: w.lv, ch: w.lv, tip: '', ids: [] });
    var id = 'w:' + w.id;
    cardIndex[id] = { unit: u, ex: { t: 'w', de: w.de, zh: w.zh, type: w.type, lv: w.lv, pl: w.type === 'n' ? PLURAL[w.id] || null : null } };
    cardIds.push(id);
  });
  G.cardIndex = cardIndex;
  G.chapters = chapters;

  // lessons needed to master a unit: about one lesson per 8 exercises, 3 to 5
  // questions added later (ex.more) don't count: a unit someone already finished stays finished
  function need(u) { return Math.min(5, Math.max(3, Math.ceil(u.ex.filter(function (x) { return !x.more; }).length / 8))); }
  function lvc(level) { return level === 'B2' ? ' b2' : level === 'C1' ? ' c1' : level === 'A1' ? ' a1' : level === 'A2' ? ' a2' : ''; }
  G.need = need;
  G.lvc = lvc;

  // ---------- icons ----------
  var UI = {
    qr: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h8v8H3zm2 2v4h4V5zm8-2h8v8h-8zm2 2v4h4V5zM3 13h8v8H3zm2 2v4h4v-4zm1-9h2v2H6zm10 0h2v2h-2zM6 16h2v2H6zm7-3h2v2h-2zm2 2h2v2h-2zm-2 2h2v4h-2zm4 0h4v2h-4zm2-4h2v2h-2zm0 6h2v2h-2z"/></svg>',
    flame: ICON.flame,
    bolt: '<svg viewBox="0 0 24 24"><path fill="#f2a900" d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>',
    target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#18a058"/><circle cx="12" cy="12" r="6.5" fill="#fff"/><circle cx="12" cy="12" r="3.5" fill="#18a058"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15.4 5 8.4 12l7 7-1.4 1.4L5.6 12 14 3.6z"/></svg>',
    close: ICON.close,
    check: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-2 15-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8z"/></svg>',
    crown: '<svg viewBox="0 0 24 24"><path d="M3 7.5 7.5 11 12 4l4.5 7L21 7.5 19.5 18h-15zM4.5 19.5h15V21h-15z"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M5 3h11a3 3 0 0 1 3 3v15H7a2 2 0 0 1-2-2zm2 14v2h10v-2z"/></svg>',
    trophy: ICON.trophy,
    chev: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5z"/></svg>',
    lessons: '<svg viewBox="0 0 24 24"><path fill="#3b5bdb" d="M4 4h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2z"/><path fill="#fff" d="M7 8h8v1.6H7zm0 3.5h8v1.6H7z"/><path fill="#8b3fd9" d="M18 7h2v13a2 2 0 0 1-2 2H7v-2h11z"/></svg>',
    acc: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#18a058"/><path fill="#fff" d="m10.5 16.2-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z"/></svg>',
    best: '<svg viewBox="0 0 24 24"><path fill="#f2a900" d="m12 2 3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.6 5.9 20.9 7.1 14l-5-4.8 6.9-.9z"/></svg>',
    time: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#3b5bdb"/><path fill="#fff" d="M11 6h2v5.4l3.6 2.1-1 1.7L11 12.6z"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><path class="tick" d="m10.6 15.4-3.3-3.3 1.4-1.4 1.9 1.9 4.7-4.7 1.4 1.4z"/></svg>'
  };
  var UNIT_ICONS = {
    clock: '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 10.4 3.6 2.1-1 1.7L11 13.6V6h2z"/>',
    link: '<path d="M10.6 13.4a1 1 0 0 1 0-1.4l4-4a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0zM8 17a3 3 0 0 1-2.1-5.1l2.5-2.5 1.4 1.4-2.5 2.5a1 1 0 0 0 1.4 1.4l2.5-2.5 1.4 1.4-2.5 2.5A3 3 0 0 1 8 17zm8.1-2.4-1.4-1.4 2.5-2.5a1 1 0 0 0-1.4-1.4l-2.5 2.5-1.4-1.4 2.5-2.5a3 3 0 0 1 4.2 4.2z" transform="translate(-1 -0.5) scale(1.08)"/>',
    branch: '<path d="M6 3a3 3 0 0 1 1 5.8v6.4a3 3 0 1 1-2 0V8.8A3 3 0 0 1 6 3zm12 3a3 3 0 0 1-2.1 2.9C15.5 12 13 13 10 13.4v-2c2.2-.4 3.7-1 4-2.6A3 3 0 1 1 18 6z"/>',
    cloud: '<path d="M7 19a5 5 0 0 1-.6-10A6.5 6.5 0 0 1 19 9.5 4.8 4.8 0 0 1 18 19z"/>',
    swap: '<path d="M7 4 3 8l4 4V9h11V7H7zm10 8v3H6v2h11v3l4-4z"/>',
    star: '<path d="m12 2 3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.6 5.9 20.9 7.1 14l-5-4.8 6.9-.9z"/>',
    chat: '<path d="M4 3h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H8l-5 4V4a1 1 0 0 1 1-1zm3 6v2h2V9zm4 0v2h2V9zm4 0v2h2V9z"/>',
    pin: '<path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5A2.5 2.5 0 1 0 14.5 9 2.5 2.5 0 0 0 12 6.5z"/>',
    key: '<path d="M14 3a7 7 0 1 1-6.3 10H6v2H4v2H2v-4l5.4-5.4A7 7 0 0 1 14 3zm2 3.5A1.5 1.5 0 1 0 17.5 8 1.5 1.5 0 0 0 16 6.5z"/>',
    target: '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 16a6 6 0 1 1 6-6 6 6 0 0 1-6 6zm0-9a3 3 0 1 0 3 3 3 3 0 0 0-3-3z"/>',
    puzzle: '<path d="M10 3a2 2 0 0 1 2 2v1h4a1 1 0 0 1 1 1v4h1a2 2 0 1 1 0 4h-1v4a1 1 0 0 1-1 1h-4v-1a2 2 0 1 0-4 0v1H4a1 1 0 0 1-1-1v-4h1a2 2 0 1 0 0-4H3V7a1 1 0 0 1 1-1h4V5a2 2 0 0 1 2-2z"/>',
    scale: '<path d="M11 3h2v2h6l-3 7a3.5 3.5 0 0 0 7 0l-3-7h1V3h-6.2A2 2 0 0 0 13 2h-2a2 2 0 0 0-1.8 1H3v2h1l-3 7a3.5 3.5 0 0 0 7 0L5 5h6v14H7v2h10v-2h-4zM4.5 6.8 6.3 11H2.7zm15 0 1.8 4.2h-3.6z"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7zm-7.7 8.9L12 14.7l7.7-3.8L22 12l-10 5-10-5zm0 5L12 19.7l7.7-3.8L22 17l-10 5-10-5z"/>',
    sort: '<path d="M3 5h18v2.4H3zm0 5.8h13v2.4H3zm0 5.8h8V19H3z"/>',
    trend: '<path d="M2 17.6 9 10.6l4 4 6.6-6.6H16V6h7v7h-2V9.4l-8 8-4-4-5.6 5.6z"/>',
    forward: '<path d="M3 18.5 11.5 12 3 5.5zm9.5 0L21 12l-8.5-6.5z"/>',
    tool: '<path d="M22.7 19 13.6 9.9c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>',
    cube: '<path d="M12 2 3 7v10l9 5 9-5V7zm0 2.3L18.8 8 12 11.7 5.2 8zM5 9.7l6 3.3v6.6l-6-3.3zm8 9.9V13l6-3.3v6.6z"/>',
    spark: '<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>',
    tag: '<path d="M21.4 11.6 12.4 2.6A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7c0 .6.2 1.1.6 1.4l9 9a2 2 0 0 0 2.8 0l7-7a2 2 0 0 0 0-2.8zM6.5 8A1.5 1.5 0 1 1 8 6.5 1.5 1.5 0 0 1 6.5 8z"/>',
    quote: '<path d="M5 6h6v6c0 3.3-1.8 5.4-5 6l-.7-1.7c1.8-.6 2.7-1.8 2.7-3.3H5zm9 0h6v6c0 3.3-1.8 5.4-5 6l-.7-1.7c1.8-.6 2.7-1.8 2.7-3.3H14z"/>'
  };
  function unitIcon(u, st) {
    if (st === 'done') return '<svg viewBox="0 0 24 24">' + UI.crown.replace(/<\/?svg[^>]*>/g, '') + '</svg>';
    return '<svg viewBox="0 0 24 24">' + (UNIT_ICONS[u.icon] || UNIT_ICONS.star) + '</svg>';
  }

  // ---------- helpers ----------
  // shownAs: unitId -> lesson count to draw instead of the real one (the path as it was before a lesson, see growPath)
  var shownAs = null;
  function lessonsOf(u) { return shownAs && shownAs[u.id] != null ? shownAs[u.id] : S.unit(u.id).lessons; }
  function unitState(u) {
    var n = lessonsOf(u);
    if (n >= need(u)) return 'done';
    if (n > 0) return 'started';
    return 'fresh';
  }
  function mastery(u) {
    var ok = 0;
    u.ids.forEach(function (id) {
      var it = S.item(id);
      if (it && it.c > 0 && it.box === 0) ok++;
    });
    return u.ids.length ? ok / u.ids.length : 0;
  }
  function validIds() { return itemIndex; }
  // memory reviews: no matching (little to recall), dictation only where German speech works
  function knownOK(id) {
    var info = itemIndex[id];
    if (!info || info.ex.t === 'm') return false;
    return info.ex.t !== 'd' || G.canDictate();
  }
  function dueMistakes() { return S.dueIds(validIds()); }
  function dueKnown() { return S.knownDueIds(knownOK); }
  function dueCount() { return dueMistakes().length + dueKnown().length; }
  function currentUnit() {
    var last = S.state.settings.lastUnit && unitById[S.state.settings.lastUnit];
    if (last && unitState(last) !== 'done') return last;
    // learners who already work further on (e.g. started before A1/A2 existed) are not sent back to A1
    var from = 0;
    for (var c = 0; c < chapters.length; c++) {
      if (chapters[c].units.some(function (u) { return S.unit(u.id).lessons > 0; })) { from = units.indexOf(chapters[c].units[0]); break; }
    }
    for (var i = from; i < units.length; i++) if (unitState(units[i]) !== 'done') return units[i];
    for (i = 0; i < from; i++) if (unitState(units[i]) !== 'done') return units[i];
    return null;
  }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  // ---------- sheets ----------
  var sheets = [], sheetN = 0;   // open sheets, the top one last
  function openSheet(html, opts) {
    opts = opts || {};
    var scrim = document.createElement('div');
    scrim.className = 'scrim';
    scrim.innerHTML = '<div class="sheet' + (opts.wide ? ' wide' : '') + '" role="dialog" aria-modal="true"><div class="grab" aria-hidden="true"></div>' + html + '</div>';
    var h = scrim.querySelector('h2');
    if (h) { h.id = h.id || 'sheet-h' + (++sheetN); scrim.firstChild.setAttribute('aria-labelledby', h.id); }
    var prevFocus = document.activeElement;
    function close() {
      var at = sheets.indexOf(close);
      if (at < 0) return;
      sheets.splice(at, 1);
      scrim.remove();
      if (!sheetRoot.querySelector('.scrim')) document.documentElement.classList.remove('sheet-open');
      document.removeEventListener('keydown', onKey, true);
      if (opts.onClose) opts.onClose();
      if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
    }
    function onKey(e) {
      if (sheets[sheets.length - 1] !== close) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
      // Tab stays inside the sheet
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(scrim.querySelectorAll('button, a[href], input, select, textarea, [tabindex="0"]'), function (x) { return !x.disabled && x.offsetParent; });
      if (!f.length) { e.preventDefault(); return; }
      var i = f.indexOf(document.activeElement);
      if (i < 0 || (e.shiftKey ? i === 0 : i === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
    }
    sheets.push(close);
    scrim.addEventListener('click', function (e) { if (e.target === scrim) close(); });
    document.addEventListener('keydown', onKey, true);
    sheetRoot.appendChild(scrim);
    var sheetEl = scrim.querySelector('.sheet');
    swipeToClose(sheetEl, close);
    // the page behind a sheet must not scroll (iOS ignores overflow:hidden on body)
    scrim.addEventListener('touchmove', function (e) {
      var inside = sheetEl.contains(e.target) && sheetEl.scrollHeight > sheetEl.clientHeight;
      if (!inside && e.cancelable) e.preventDefault();
    }, { passive: false });
    // same for mouse wheel / trackpad, without touching the page's scroll position
    scrim.addEventListener('wheel', function (e) {
      var inside = sheetEl.contains(e.target) && sheetEl.scrollHeight > sheetEl.clientHeight;
      if (!inside) e.preventDefault();
    }, { passive: false });
    document.documentElement.classList.add('sheet-open');
    var x = scrim.querySelector('[data-close]');
    if (x) x.onclick = close;
    var f = scrim.querySelector('[data-autofocus]') || scrim.querySelector('button');
    if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 30);
    return { el: scrim, close: close };
  }

  function swipeToClose(sh, close) {
    var y0 = null, dy = 0;
    sh.addEventListener('touchstart', function (e) {
      if (sh.scrollTop > 0 || !window.matchMedia('(max-width: 700px)').matches) return;
      if (e.target.closest && e.target.closest('input[type=range], .lvl-ticks')) return;
      y0 = e.touches[0].clientY; dy = 0; sh.style.transition = 'none';
    }, { passive: true });
    sh.addEventListener('touchmove', function (e) {
      if (y0 === null) return;
      dy = Math.max(0, e.touches[0].clientY - y0);
      if (dy > 0 && e.cancelable) e.preventDefault();
      sh.style.transform = 'translateY(' + dy + 'px)';
    }, { passive: false });
    sh.addEventListener('touchend', function () {
      if (y0 === null) return;
      y0 = null;
      sh.style.transition = 'transform .2s ease';
      if (dy > 90) { sh.style.transform = 'translateY(100%)'; setTimeout(close, 180); }
      else sh.style.transform = '';
    });
    // the system took the touch over (a call, a gesture): back into place
    sh.addEventListener('touchcancel', function () {
      if (y0 === null) return;
      y0 = null;
      sh.style.transition = 'transform .2s ease'; sh.style.transform = '';
    });
  }

  function confirmDlg(o) {
    return new Promise(function (resolve) {
      var done = false;
      var s = openSheet(
        '<div class="sheet-head"><div><h2>' + esc(o.title) + '</h2>' + (o.text ? '<p>' + esc(o.text) + '</p>' : '') + '</div></div>' +
        '<div class="sheet-actions">' +
          '<button class="btn ghost' + (o.danger ? ' danger' : '') + '" data-v="1">' + esc(o.ok) + '</button>' +
          '<button class="btn" data-v="0" data-autofocus>' + esc(o.cancel || t('Abbrechen')) + '</button>' +
        '</div>', { onClose: function () { if (!done) resolve(false); } });
      s.el.querySelectorAll('[data-v]').forEach(function (b) {
        b.onclick = function () { done = true; resolve(b.dataset.v === '1'); s.close(); };
      });
    });
  }
  // import: merge (keeps both devices' progress) or replace; resolves 'merge', 'replace' or null
  function importDlg() {
    return new Promise(function (resolve) {
      var done = false;
      var s = openSheet(
        '<div class="sheet-head"><div><h2>' + esc(t('Importieren?')) + '</h2><p>' + esc(t('Zusammenführen behält den Fortschritt von beiden Geräten.')) + '</p></div></div>' +
        '<div class="sheet-actions stack">' +
          '<button class="btn" data-v="merge" data-autofocus>' + esc(t('Zusammenführen')) + '</button>' +
          '<button class="btn ghost danger" data-v="replace">' + esc(t('Ersetzen')) + '</button>' +
          '<button class="btn ghost" data-v="">' + esc(t('Abbrechen')) + '</button>' +
        '</div>', { onClose: function () { if (!done) resolve(null); } });
      s.el.querySelectorAll('[data-v]').forEach(function (b) {
        b.onclick = function () { done = true; resolve(b.dataset.v || null); s.close(); };
      });
    });
  }
  // add a speaker button to German sentences: .tip example lines and [data-say] lines
  function wireSpeak(container) {
    if (!S.state.settings.tts || !G.sound.canSpeak()) return;
    container.querySelectorAll('.tip .ex p[lang="de"], [data-say]').forEach(function (p) {
      if (p.classList.contains('speakable')) return;
      var text = p.getAttribute('data-say') || p.textContent;
      if (!text) return;
      var b = document.createElement('button');
      b.className = 'say';
      b.setAttribute('aria-label', t('Vorlesen'));
      b.innerHTML = G.ICON.speak;
      p.appendChild(b);
      p.classList.add('speakable');
      p.onclick = function () { G.sound.speak(text); };
    });
  }
  G.ui = { confirm: confirmDlg, toast: toast, sheet: openSheet, closeSheets: function () { sheets.slice().reverse().forEach(function (c) { c(); }); }, wireSpeak: wireSpeak };

  function unitSheet(u) {
    var st = S.unit(u.id), n = Math.min(st.lessons, need(u));
    var label = t(n === 0 ? 'Starten' : n < need(u) ? 'Weiter' : 'Üben');
    var dots = '';
    for (var i = 0; i < need(u); i++) dots += '<i class="' + (i < n ? 'on' : '') + '"></i>';
    var s = openSheet(
      '<div class="sheet-head">' +
        '<div><span class="tag' + lvc(u.level) + '">' + u.ch + '</span>' +
        '<h2 style="margin-top:8px" lang="de">' + esc(u.title) + '</h2><p>' + esc(u.zh) + '</p>' +
        '<div class="dots" aria-label="' + t('{n} von {m} Lektionen', { n: n, m: need(u) }) + '">' + dots + '</div></div>' +
        '<button class="icon-btn" data-close aria-label="' + t('Schließen') + '">' + UI.close + '</button>' +
      '</div>' +
      '<div class="sheet-actions">' +
        '<button class="btn ghost" data-act="tip">' + t('Grammatik') + '</button>' +
        '<button class="btn" data-act="go" data-autofocus>' + label + '</button>' +
      '</div>');
    s.el.querySelector('[data-act="tip"]').onclick = function () { s.close(); location.hash = '#/unit/' + u.id; };
    s.el.querySelector('[data-act="go"]').onclick = function () { s.close(); startUnit(u); };
  }

  // quick jump between difficulty levels
  function chapterSheet() {
    var s = openSheet(
      '<div class="sheet-head"><div><h2>' + t('Kapitel wählen') + '</h2></div>' +
        '<button class="icon-btn" data-close aria-label="' + t('Schließen') + '">' + UI.close + '</button></div>' +
      '<div class="list">' + chapters.map(function (c) {
        var done = c.units.filter(function (u) { return unitState(u) === 'done'; }).length;
        var score = S.testScore(c.id);
        return '<button class="row ch-row" data-ch="' + c.id + '"><span class="tag' + lvc(c.level) + '">' + c.id + '</span>' +
          '<span class="grow"><span class="t">' + esc(t(c.title)) + '</span><div class="mini-meter"><i style="width:' + (100 * done / c.units.length) + '%"></i></div></span>' +
          '<span class="pct">' + (score >= S.PASS ? UI.trophy.replace('<svg', '<svg width="20" height="20" fill="#f2a900"') : done + ' / ' + c.units.length) + '</span></button>';
      }).join('') + '</div>', { wide: true });
    s.el.querySelectorAll('[data-ch]').forEach(function (b) {
      b.onclick = function () {
        s.close();
        var sec = document.getElementById('ch-' + b.dataset.ch);
        if (sec) sec.scrollIntoView({ block: 'start', behavior: 'smooth' });
      };
    });
  }

  function startUnit(u) {
    S.state.settings.lastUnit = u.id;
    S.save();
    G.lesson.start({ kind: 'unit', unit: u });
  }

  function testSheet(lv) {
    var best = testHearts(lv), ch = chapterById[lv];
    var s = openSheet(
      '<div class="sheet-head">' +
        '<div><span class="tag' + lvc(ch.level) + '">' + lv + '</span>' +
        '<h2 style="margin-top:8px">' + t('Abschnittstest') + '</h2><p>' + t('{n} Fragen', { n: TEST_SIZE }) + ' · ' + G.heartsHTML(TEST_HEARTS, TEST_HEARTS) + (best ? ' · ' + t(best === 1 ? 'Bestwert: noch {n} Herz' : 'Bestwert: noch {n} Herzen', { n: best }) : '') + '</p></div>' +
        '<button class="icon-btn" data-close aria-label="' + t('Schließen') + '">' + UI.close + '</button>' +
      '</div>' +
      '<button class="btn gold block" data-act="go" data-autofocus>' + t('Test starten') + '</button>');
    s.el.querySelector('[data-act="go"]').onclick = function () { s.close(); startTest(lv); };
  }
  // Every mistake costs a heart; no hearts left = not passed. Saved is still the score in % (old and synced
  // progress): with 15 questions, 3 mistakes are 80% = S.PASS, so 4 hearts pass exactly the same tests.
  var TEST_SIZE = 15, TEST_HEARTS = 4;
  function testHearts(lv) { return Math.max(0, TEST_HEARTS - Math.round((100 - S.testScore(lv)) * TEST_SIZE / 100)); }
  G.testHearts = testHearts;
  function startTest(lv) {
    var picks = [];
    var pool = [];
    G.shuffle(chapterById[lv].units).forEach(function (u) {
      var ids = G.shuffle(u.ids.filter(function (id) { return itemIndex[id].ex.t !== 'm'; }));
      picks.push(ids[0]);
      pool = pool.concat(ids.slice(1));
    });
    G.shuffle(pool).forEach(function (id) { if (picks.length < TEST_SIZE) picks.push(id); });
    G.lesson.start({ kind: 'test', level: lv, hearts: TEST_HEARTS, ids: G.shuffle(picks.slice(0, TEST_SIZE)) });
  }

  // ---------- placement test ----------
  // The learner first puts a slider on where they think they are (A1 … C1.2); the test starts with that chapter
  // and then walks up or down one chapter at a time: 2 right answers = chapter known, go up; 2 wrong = not known,
  // go down. It ends where a known chapter sits right below one that is not known, or after 24 questions.
  // Each probe takes 2–3 questions from different units of the chapter. The question type follows the answers:
  // gap filling while the last answers were right, multiple choice after a mistake.
  // Chapters up to the highest known one are marked done; the next one is where to start.
  var PLACE_OK = 2, PLACE_MAX = 24, placeFrom = 2;
  function placementOffered() {
    return !S.state.placed && !units.some(function (u) { return S.unit(u.id).lessons > 0; });
  }
  // replay the answers: lo = highest chapter known so far, hi = lowest not known, mid = chapter being probed
  function placeState(asked, wrong, from) {
    var n = chapters.length, lo = -1, hi = n, mid = Math.max(0, Math.min(n - 1, from == null ? placeFrom : from));
    var r = 0, w = 0, used = {}, recent = [], over = false;
    asked.forEach(function (id) {
      if (over) return;
      used[itemIndex[id].unit.id] = true;
      recent.push(!wrong[id]);
      if (wrong[id]) w++; else r++;
      if (r >= PLACE_OK || w >= PLACE_OK) {
        if (r >= PLACE_OK) { lo = mid; mid++; } else { hi = mid; mid--; }
        r = w = 0; used = {};
        if (mid <= lo || mid >= hi) over = true;
      }
    });
    if (asked.length >= PLACE_MAX) over = true;
    return { lo: lo, hi: hi, mid: mid, r: r, w: w, used: used, recent: recent, over: over };
  }
  G.placeNext = function (asked, wrong, from) {
    var st = placeState(asked, wrong, from);
    if (st.over) return null;
    var ch = chapters[st.mid];
    var last3 = st.recent.slice(-3), right = last3.filter(Boolean).length;
    var hard = last3.length > 0 && last3[last3.length - 1] && right >= Math.min(2, last3.length);
    var fresh = ch.units.filter(function (u) { return !st.used[u.id]; });
    var pick = null;
    G.shuffle(fresh.length ? fresh : ch.units.slice()).some(function (u) {
      var pool = u.ids.filter(function (id) { return asked.indexOf(id) < 0 && itemIndex[id].ex.t === (hard ? 'i' : 'c'); });
      if (!pool.length) pool = u.ids.filter(function (id) { var t = itemIndex[id].ex.t; return asked.indexOf(id) < 0 && (t === 'c' || t === 'i'); });
      if (pool.length) pick = G.shuffle(pool)[0];
      return !!pick;
    });
    if (!pick) return null;
    // progress bar: rest of this probe plus the next probe in the direction the answers point
    var left = PLACE_OK - Math.max(st.r, st.w) + (st.mid + 1 < st.hi && st.mid - 1 > st.lo ? PLACE_OK : 0);
    return { id: pick, total: Math.min(PLACE_MAX, asked.length + left) };
  };
  // the slider: where the learner thinks they are; the test starts there
  function startPlacement() {
    var v = placeFrom;
    function label() {
      var c = chapters[v];
      return '<span class="tag' + lvc(c.level) + '">' + c.id + '</span><b>' + esc(t(c.title)) + '</b>';
    }
    var sh = openSheet(
      '<div class="sheet-head"><div><h2>' + t('Wie gut ist dein Deutsch jetzt?') + '</h2></div>' +
        '<button class="icon-btn" data-close aria-label="' + t('Schließen') + '">' + UI.close + '</button></div>' +
      '<div class="lvl-pick"><div class="lvl-now" aria-live="polite">' + label() + '</div>' +
        '<input type="range" min="0" max="' + (chapters.length - 1) + '" step="1" value="' + v + '" aria-label="' + esc(t('Wie gut ist dein Deutsch jetzt?')) + '">' +
        '<div class="lvl-ticks" aria-hidden="true">' + chapters.map(function (c, i) { return '<span data-i="' + i + '" style="--i:' + i + ';--n:' + (chapters.length - 1) + '">' + c.id + '</span>'; }).join('') + '</div>' +
        '<p class="lvl-sub">' + t('Der Test beginnt hier und geht mit deinen Antworten hoch oder runter.') + '</p></div>' +
      '<button class="btn block" data-act="go">' + t('Test starten') + '</button>');
    var range = sh.el.querySelector('input[type=range]'), now = sh.el.querySelector('.lvl-now');
    function set(x) {
      v = +x; range.value = v; now.innerHTML = label();
      range.style.setProperty('--p', (100 * v / (chapters.length - 1)) + '%');
      sh.el.querySelectorAll('.lvl-ticks span').forEach(function (s) { s.classList.toggle('on', +s.dataset.i === v); });
    }
    range.oninput = function () { set(range.value); G.sound.tap(); };
    sh.el.querySelectorAll('.lvl-ticks span').forEach(function (s) { s.onclick = function () { set(s.dataset.i); }; });
    set(v);
    sh.el.querySelector('[data-act="go"]').onclick = function () {
      placeFrom = v;
      sh.close();
      var first = G.placeNext([], {});
      if (first) G.lesson.start({ kind: 'place', ids: [first.id], total: first.total });
    };
  }
  G.onPlacement = function (ids, wrong, from) {
    var st = placeState(ids, wrong, from), need = {};
    var done = chapters.slice(0, st.lo + 1).map(function (c) { return c.id; });
    var start = st.lo + 1 < chapters.length ? chapters[st.lo + 1].id : null;
    done.forEach(function (id) { chapterById[id].units.forEach(function (u) { if (unitState(u) !== 'done') need[u.id] = G.need(u); }); });
    S.placeUnits(need);
    // the learning path lights these up one by one when it is shown next (glowPath)
    pendingGlow = Object.keys(need);
    if (start) S.set('lastUnit', chapterById[start].units[0].id);
    return { done: done, start: start };
  };

  // first start, full screen: 1. interface language, 2. placement test (can be skipped).
  // Changing the language reloads the page (English content is loaded at start), so step 2 is remembered in settings.onboard.
  function placementWelcome() {
    var st = S.state.settings;
    if (!placementOffered() || st.placeAsked || location.hash.replace(/^#\/?/, '') !== '') return;
    var el = document.createElement('div');
    el.className = 'onboard';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    document.body.appendChild(el);
    document.documentElement.classList.add('onboarding');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.innerHTML = '<div class="ob-bg" aria-hidden="true"><i></i><i></i><i></i></div><div class="ob-stage"></div>';
    var stage = el.querySelector('.ob-stage');
    function show(html) { stage.innerHTML = html; }
    // the current step slides out, the next one comes in
    function swap(next) {
      if (still) return next();
      stage.classList.add('out');
      setTimeout(function () { stage.classList.remove('out'); next(); }, 220);
    }
    // the whole screen lifts away to the learning path (or into the test)
    function leave(then) {
      function end() { el.remove(); document.documentElement.classList.remove('onboarding'); if (then) then(); }
      if (still) return end();
      el.classList.add('leave');
      setTimeout(end, 320);
    }
    function dots(n) { return '<div class="ob-dots" aria-hidden="true"><i' + (n === 1 ? ' class="on"' : '') + '></i><i' + (n === 2 ? ' class="on"' : '') + '></i></div>'; }
    function step1() {
      show('<div class="ob-body">' + dots(1) +
        '<img class="ob-logo ob-in" style="--i:0" src="icons/icon-192.png" alt="" width="72" height="72">' +
        '<p class="ob-hello ob-in" style="--i:1" lang="de" aria-hidden="true"><span>Hallo!</span><span>你好！</span><span>Hello!</span></p>' +
        '<h1 class="ob-in" style="--i:2">Umlaut</h1><p class="ob-sub ob-in" style="--i:3">选择界面语言<br>Choose your language</p>' +
        '<div class="ob-btns"><button class="btn block ob-in" style="--i:4" data-lang="zh">中文</button><button class="btn ghost block ob-in" style="--i:5" data-lang="en">English</button></div></div>');
      el.querySelectorAll('[data-lang]').forEach(function (b) {
        b.onclick = function () {
          var l = b.dataset.lang;
          S.set('onboard', 2);
          if (l !== G.i18n.lang()) { S.set('lang', l); S.flush(); location.reload(); return; }
          swap(step2);
        };
      });
    }
    function step2() {
      show('<div class="ob-body">' + dots(2) +
        '<div class="ob-levels ob-in" style="--i:0" aria-hidden="true">' + chapters.map(function (c, i) {
          return '<span class="tag' + lvc(c.level) + '" style="--j:' + i + '">' + c.id + '</span>';
        }).join('') + '</div>' +
        '<h1 class="ob-in" style="--i:1">' + t('Einstufungstest') + '</h1>' +
        '<p class="ob-sub ob-in" style="--i:2">' + t('Kurzer Test, der sich deinen Antworten anpasst: höchstens {n} Fragen. Kapitel, die du schon kannst, werden als erledigt markiert.', { n: PLACE_MAX }) + '</p>' +
        '<div class="ob-btns"><button class="btn block ob-in" style="--i:3" data-act="go">' + t('Test starten') + '</button>' +
        '<button class="btn ghost block ob-in" style="--i:4" data-act="skip">' + t('Bei A1 anfangen') + '</button>' +
        // a second device: take the progress over from the first one
        (G.sync.canScan() ? '<button class="ob-link ob-in" style="--i:5" data-act="scan">' + t('Fortschritt von einem anderen Gerät') + '</button>' : '') + '</div></div>');
      function done(then) { S.set('placeAsked', true); S.set('onboard', 0); leave(then); }
      el.querySelector('[data-act="go"]').onclick = function () { done(startPlacement); };
      el.querySelector('[data-act="skip"]').onclick = function () { done(); };
      var sc = el.querySelector('[data-act="scan"]');
      if (sc) sc.onclick = function () { done(G.sync.scan); };
      el.querySelector('[data-act="go"]').focus();
    }
    if (st.onboard === 2) step2(); else step1();
  }
  // settings: take the placement test again; it only marks chapters as done and moves the starting point, nothing is erased
  function replace() {
    home();
    startPlacement();
  }

  // ---------- TestDaF mock test ----------
  // 30 items from all chapters in exam order, 30 minutes, after chapter C1.1. Unlocks nothing; every result is kept.
  var MOCK_PARTS = [
    { id: 'gram', name: 'Strukturen', n: 8 },     // choice and gap fill from B2 / C1 units (not connectors)
    { id: 'conn', name: 'Konnektoren', n: 6 },    // choice and gap fill from the connector units
    { id: 'fix', name: 'Fehlersuche', n: 6 },
    { id: 'rew', name: 'Umformung', n: 6 },
    { id: 'text', name: 'Textlücken', n: 4 }
  ];
  var MOCK_MIN = 30, MOCK_AFTER = 'C1.1';
  function mockPart(id) {
    var info = itemIndex[id], t = info.ex.t;
    if (t === 'p') return 'text';
    if (t === 'f') return 'fix';
    if (t === 'u') return 'rew';
    if (t !== 'c' && t !== 'i') return null;
    if (G.errors.UNIT[info.unit.id] === 'conn') return 'conn';
    return info.unit.level === 'B2' || info.unit.level === 'C1' ? 'gram' : null;
  }
  function mockPick() {
    var pools = {};
    Object.keys(itemIndex).forEach(function (id) {
      var k = itemIndex[id].ex.t === 'd' ? null : mockPart(id);
      if (k) (pools[k] = pools[k] || []).push(id);
    });
    var out = [];
    MOCK_PARTS.forEach(function (p) {
      // one item per unit first, so a part covers as many topics as it can
      var seen = {}, pick = [];
      G.shuffle(pools[p.id] || []).forEach(function (id) {
        var u = itemIndex[id].unit.id;
        if (pick.length < p.n && !seen[u]) { seen[u] = 1; pick.push(id); }
      });
      G.shuffle(pools[p.id] || []).forEach(function (id) { if (pick.length < p.n && pick.indexOf(id) < 0) pick.push(id); });
      out = out.concat(pick);
    });
    return out;
  }
  G.mockPick = mockPick;
  function mockUnlocked() {
    var c = chapterById[MOCK_AFTER];
    return !c || c.units.every(function (u) { return unitState(u) === 'done'; });
  }
  function mockSheet() {
    var hist = (S.state.mock || []).slice(-8), best = hist.reduce(function (m, r) { return Math.max(m, r.s); }, 0);
    var s = openSheet(
      '<div class="sheet-head"><div><span class="tag c1">TestDaF</span>' +
        '<h2 style="margin-top:8px">' + t('TestDaF-Probe') + '</h2>' +
        '<p>' + t('{n} Aufgaben · {m} Minuten', { n: MOCK_PARTS.reduce(function (a, p) { return a + p.n; }, 0), m: MOCK_MIN }) + (best ? ' · ' + t('Bestwert {n}%', { n: best }) : '') + '</p></div>' +
        '<button class="icon-btn" data-close aria-label="' + t('Schließen') + '">' + UI.close + '</button></div>' +
      (hist.length ? '<h3 class="mock-h">' + t('Letzte Ergebnisse') + '</h3><div class="week mock-trend">' + hist.map(function (r) {
        return '<div class="bar' + (r.s >= S.PASS ? ' goal' : '') + '"><em>' + esc(r.s) + '</em><i style="height:' + Math.max(4, +r.s || 0) + '%"></i><span>' + esc(String(r.d).slice(5).replace('-', '/')) + '</span></div>';
      }).join('') + '</div>' : '') +
      '<button class="btn gold block" data-act="go" data-autofocus>' + t('Test starten') + '</button>', { wide: true });
    s.el.querySelector('[data-act="go"]').onclick = function () { s.close(); startMock(); };
  }
  function startMock() {
    var ids = mockPick();
    if (ids.length) G.lesson.start({ kind: 'mock', ids: ids, minutes: MOCK_MIN });
  }
  function mockRowHTML() {
    var open = mockUnlocked(), last = (S.state.mock || []).slice(-1)[0];
    return '<button class="row" data-act="mock"' + (open ? '' : ' disabled') + '><span class="row-ic mock">' + PR_ICON.mock + '</span>' +
      '<span class="grow"><span class="t">' + t('TestDaF-Probe') + '</span><span class="s">' +
      (open ? (last ? t('Zuletzt {n}%', { n: last.s }) + ' · ' : '') + t('{n} Aufgaben · {m} Minuten', { n: 30, m: MOCK_MIN }) : t('Nach {ch} freigeschaltet', { ch: MOCK_AFTER })) +
      '</span></span>' + (open ? PR_ICON.go : '') + '</button>';
  }
  // end of a mock test (lesson.js): score by part, a verdict, the units behind the mistakes
  G.onMock = function (ids, attempted, wrong, score, ms) {
    var parts = {}, units = {}, cats = {};
    ids.forEach(function (id) {
      var k = mockPart(id), p = parts[k] || (parts[k] = { n: 0, ok: 0 });
      p.n++;
      if (attempted[id] && !wrong[id]) { p.ok++; return; }
      var u = itemIndex[id].unit;
      units[u.id] = (units[u.id] || 0) + 1;
      if (attempted[id]) { var c = G.errors.of(id, itemIndex[id], S.item(id)); if (c) cats[c] = (cats[c] || 0) + 1; }
    });
    S.addMock({ d: S.dayKey(), s: score, ms: ms });
    var rows = MOCK_PARTS.filter(function (p) { return parts[p.id]; }).map(function (p) {
      var x = parts[p.id], pc = Math.round(100 * x.ok / x.n);
      return { name: t(p.name), pc: pc, html: '<div class="goal-line"><span class="acc-name">' + t(p.name) + '</span><div class="meter ' + accClass(pc) + '"><i style="width:' + pc + '%"></i></div><b>' + x.ok + '/' + x.n + '</b></div>' };
    });
    var weak = rows.filter(function (r) { return r.pc < 70; }).sort(function (a, b) { return a.pc - b.pc; }).slice(0, 2);
    var cat = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; })[0];
    var verdict = weak.length ? t('Noch unsicher: {list}', { list: weak.map(function (r) { return r.name; }).join(t(', ')) }) : t('Sicher in allen Teilen.');
    var top = Object.keys(units).sort(function (a, b) { return units[b] - units[a]; }).slice(0, 3);
    return { html: '<div class="mock-result card"><div class="acc-list">' + rows.map(function (r) { return r.html; }).join('') + '</div>' +
      '<p class="mock-verdict">' + esc(verdict) + (cat ? '<br><small>' + esc(t('Häufigster Fehler: {c}', { c: t(G.errors.NAMES[cat]) })) + '</small>' : '') + '</p>' +
      (top.length ? '<h3>' + t('Diese Einheiten wiederholen') + '</h3><div class="list">' + top.map(function (id) {
        var u = unitById[id];
        return '<button class="row" data-goto="#/unit/' + id + '"><span class="tag' + lvc(u.level) + '">' + u.ch + '</span><span class="grow"><span class="t" lang="de">' + esc(u.title) + '</span></span>' + PR_ICON.go + '</button>';
      }).join('') + '</div>' : '') + '</div>' };
  };

  // mistakes first, then items that are due again to stay in memory
  function startReview() {
    var ids = dueMistakes().slice(0, 10);
    dueKnown().forEach(function (id) { if (ids.length < 10) ids.push(id); });
    if (!ids.length) return;
    G.lesson.start({ kind: 'review', ids: G.shuffle(ids) });
  }

  function startMixed() {
    var pool = [];
    units.forEach(function (u) {
      if (S.unit(u.id).lessons > 0) u.ids.forEach(function (id) { if (itemIndex[id].ex.t !== 'm') pool.push(id); });
    });
    if (!pool.length) return;
    var weak = pool.filter(function (id) { var it = S.item(id); return it && it.box > 0; });
    var pick = G.shuffle(weak).slice(0, 4);
    G.shuffle(pool).forEach(function (id) { if (pick.length < 10 && pick.indexOf(id) < 0) pick.push(id); });
    G.lesson.start({ kind: 'practice', ids: G.shuffle(pick) });
  }

  // dictation practice: 10 sentences from units already studied, sentences answered correctly first
  function dictationPool() {
    var pool = [];
    units.forEach(function (u) { if (S.unit(u.id).lessons > 0) pool = pool.concat(u.dIds || []); });
    return pool;
  }
  function startDictation() {
    G.dictPause.clear();   // chosen on purpose: the "can't listen now" pause is over
    var pool = G.shuffle(dictationPool());
    var known = pool.filter(function (id) { var it = S.item(itemIndex[id].ex.src); return it && it.c > 0; });
    var pick = known.slice(0, 10);
    pool.forEach(function (id) { if (pick.length < 10 && pick.indexOf(id) < 0) pick.push(id); });
    if (pick.length) G.lesson.start({ kind: 'practice', ids: pick });
  }

  function unseenWordItems() {
    var seen = S.state.words || {};
    return Object.keys(itemIndex).filter(function (id) {
      return itemIndex[id].ex.t !== 'm' && itemIndex[id].ex.t !== 'd' && G.vocab.of(id).some(function (w) { return !seen[w.id]; });
    });
  }
  function startWords() {
    var ids = G.shuffle(unseenWordItems()).slice(0, 10);
    if (!ids.length) return;
    G.lesson.start({ kind: 'practice', ids: ids });
  }
  function wordStats() {
    var seen = S.state.words || {}, by = {}, total = 0, got = 0;
    G.vocab.list.forEach(function (w) {
      var b = by[w.lv] || (by[w.lv] = { total: 0, seen: 0 });
      b.total++; total++;
      if (seen[w.id]) { b.seen++; got++; }
    });
    return { by: by, total: total, seen: got };
  }

  // ---------- word cards ----------
  // due: wrong cards (box) and cards answered right that are due again (3 / 10 / 30 / 90 days, store.js)
  var CARD_SIZE = 10;
  function cardDue() {
    var now = Date.now();
    return cardIds.filter(function (id) {
      var it = S.item(id);
      return it && (it.box > 0 ? it.due <= now : it.k > 0 && it.k < S.KNOWN_STEPS && it.kd <= now);
    }).sort(function (a, b) { var A = S.item(a), B = S.item(b); return (A.box > 0 ? A.due : A.kd) - (B.box > 0 ? B.due : B.kd); });
  }
  // new cards: words already met in exercises first, then by level (B1 → C1) in list order
  // A1/A2 words come first for beginners; for learners already past A2 they come last
  function pastA() {
    return units.some(function (u) { return !/^A/.test(u.level) && S.unit(u.id).lessons > 0; }) ||
      units.every(function (u) { return !/^A/.test(u.level) || unitState(u) === 'done'; });
  }
  function cardNew() {
    var past = pastA(), seen = S.state.words || {}, LV = { A1: past ? 3 : -2, A2: past ? 3.5 : -1, B1: 0, B2: 1, C1: 2 };
    return cardIds.filter(function (id) { return !S.item(id); })
      .map(function (id, i) { var ex = cardIndex[id].ex; return { id: id, s: (seen[id.slice(2)] ? 0 : 10) + (LV[ex.lv] || 0) * 3 + i / 1000 }; })
      .sort(function (a, b) { return a.s - b.s; }).map(function (x) { return x.id; });
  }
  function cardStats() {
    var learned = 0;
    cardIds.forEach(function (id) { var it = S.item(id); if (it && it.c > 0 && it.box === 0) learned++; });
    return { due: cardDue().length, learned: learned, total: cardIds.length };
  }
  function startCards() {
    var ids = cardDue().slice(0, CARD_SIZE);
    cardNew().forEach(function (id) { if (ids.length < CARD_SIZE) ids.push(id); });
    if (ids.length) G.lesson.start({ kind: 'cards', ids: G.shuffle(ids) });
  }
  function cardRowHTML() {
    var cs = cardStats();
    return '<button class="row card-row" data-act="cards"><span class="row-ic cards">' + PR_ICON.cards + '</span>' +
      '<span class="grow"><span class="t">' + t('Wortkarten') + '</span><span class="s">' +
      (cs.due ? t('{n} fällig', { n: cs.due }) + ' · ' : '') + t('{a} von {b} gelernt', { a: cs.learned, b: cs.total }) + '</span></span>' + PR_ICON.go + '</button>';
  }

  function refRowHTML() {
    return '<a class="row" href="#/ref"><span class="row-ic ref">' + PR_ICON.ref + '</span>' +
      '<span class="grow"><span class="t">' + t('Grammatik nachschlagen') + '</span></span>' + PR_ICON.go + '</a>';
  }

  // ---------- chrome (topbar, rail, nav) ----------
  function chips() {
    var st = S.streak(), today = S.todayXP(), goal = S.state.settings.goal;
    return '<span class="chip flame' + (S.streakActiveToday() ? '' : ' off') + '" title="' + t('Serie') + '" aria-label="' + t('Serie: {n}', { n: st }) + '">' + UI.flame + st + '</span>' +
      '<span class="chip xp" title="XP" aria-label="' + t('XP gesamt: {n}', { n: S.state.xp }) + '">' + UI.bolt + S.state.xp + '</span>' +
      '<span class="chip goal" title="' + t('Tagesziel') + '" aria-label="' + t('Heute {a} von {b} XP', { a: today, b: goal }) + '">' + UI.target + Math.min(today, goal) + '/' + goal + '</span>' +
      // quick way to the QR progress transfer (js/sync.js), also in settings → data
      '<button type="button" class="chip qr" data-act="qr" title="' + t('Fortschritt übertragen') + '" aria-label="' + t('Fortschritt übertragen') + '">' + UI.qr + '</button>';
  }
  function qrSheet() {
    var s = openSheet(
      '<div class="sheet-head"><div><h2>' + esc(t('Fortschritt übertragen')) + '</h2></div></div>' +
      '<div class="sheet-actions stack">' +
        (G.sync.canScan() ? '<button class="btn" data-sync="scan" data-autofocus>' + esc(t('QR-Code scannen')) + '</button>' : '') +
        '<button class="btn ghost" data-sync="pin">' + esc(t('Code eingeben')) + '</button>' +
        '<button class="btn ghost" data-sync="send">' + esc(t('QR-Code zeigen')) + '</button>' +
      '</div>');
    s.el.querySelectorAll('[data-sync]').forEach(function (b) { b.onclick = function () { s.close(); G.sync[b.dataset.sync](); }; });
  }
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-act="qr"]')) qrSheet(); });

  function renderChrome(route) {
    topbar.innerHTML = '<div class="chip-row">' + chips() + '</div>';
    var due = dueCount();
    var today = S.todayXP(), goal = S.state.settings.goal;
    function doneOf(list) { return list.filter(function (u) { return unitState(u) === 'done'; }).length; }
    var ws = wordStats();
    rail.innerHTML =
      '<div class="chip-row">' + chips() + '</div>' +
      '<div class="card"><h3>' + t('Tagesziel') + '</h3><div class="goal-line"><div class="meter' + (today >= goal ? ' ok' : '') + '"><i style="width:' + Math.min(100, 100 * today / goal) + '%"></i></div><b>' + Math.min(today, goal) + ' / ' + goal + ' XP</b></div></div>' +
      (due ? '<div class="card"><h3>' + t('{n} zu wiederholen', { n: due }) + '</h3><button class="btn bad block small" data-act="review">' + t('Wiederholen') + '</button></div>' : '') +
      '<div class="card"><h3>' + t('Fortschritt') + '</h3><div class="prog-list">' +
        chapters.map(function (c) { return progressRow(c.id, doneOf(c.units), c.units.length, c.level); }).join('') +
      '</div></div>' +
      '<a class="card card-link" href="#/words"><h3>' + t('Wortschatz') + '</h3><div class="goal-line"><div class="meter ok"><i style="width:' + (100 * ws.seen / Math.max(1, ws.total)) + '%"></i></div><b>' + ws.seen + ' / ' + ws.total + '</b></div></a>';
    var rb = rail.querySelector('[data-act="review"]');
    if (rb) rb.onclick = startReview;
    countChips();

    document.querySelectorAll('.nav-link').forEach(function (a) {
      var on = a.dataset.nav === route;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.documentElement.style.setProperty('--tb', topbar.offsetHeight + 'px');
    var badge = document.querySelector('[data-badge="review"]');
    badge.hidden = !due || S.state.settings.reviewBadge === false;
    badge.textContent = due > 99 ? '99+' : due;
    var dot = document.querySelector('[data-dot="settings"]');
    if (dot) dot.hidden = !G.backup.needsExport();
  }
  // XP and the daily goal count up to the new value once the lesson closes (seen: what was last shown)
  var seenXP = null, countT = null;
  function countChips() {
    if (document.body.classList.contains('in-lesson')) return;
    var now = { xp: S.state.xp, today: S.todayXP() }, from = seenXP, goal = S.state.settings.goal;
    clearTimeout(countT);
    if (!from || now.xp <= from.xp || stillMotion()) { seenXP = now; return; }
    function text(el, v) { var n = el.lastChild; if (n && n.nodeType === 3) n.nodeValue = v; }
    var t0 = 0, dur = 700;
    function frame(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      document.querySelectorAll('.chip.xp').forEach(function (el) { text(el, Math.round(from.xp + (now.xp - from.xp) * e)); });
      document.querySelectorAll('.chip.goal').forEach(function (el) { text(el, Math.min(goal, Math.round(from.today + (now.today - from.today) * e)) + '/' + goal); });
      if (k < 1) requestAnimationFrame(frame);
    }
    // old values right away
    document.querySelectorAll('.chip.xp, .chip.goal').forEach(function (el) { text(el, el.classList.contains('xp') ? from.xp : Math.min(goal, from.today) + '/' + goal); });
    countT = setTimeout(function () {
      seenXP = now;
      document.querySelectorAll('.chip.xp, .chip.goal').forEach(function (el) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
      requestAnimationFrame(frame);
    }, 350);
  }
  function progressRow(lv, done, total, level) {
    return '<div class="goal-line"><span class="tag' + lvc(level || lv) + '">' + lv + '</span><div class="meter ok"><i style="width:' + (100 * done / total) + '%"></i></div><b>' + done + ' / ' + total + '</b></div>';
  }

  // ---------- views ----------
  var OFFS = [0, 0.9, 1.4, 0.9, 0, -0.9, -1.4, -0.9];

  function buildLearn(into) {   // into: a detached element to draw into (no handlers)
    var cur = currentUnit();
    var html = '';
    chapters.forEach(function (ch) {
      var lv = ch.id, list = ch.units, lvl = ch.level.toLowerCase();
      if (!list.length) return;
      var done = list.filter(function (u) { return unitState(u) === 'done'; }).length;
      html += '<section class="chapter" aria-label="' + lv + '" id="ch-' + lv + '">' +
        '<button class="section-banner ' + lvl + '" data-chapters aria-haspopup="dialog"><span class="sb-text"><small>' + lv + '</small><strong>' + esc(t(ch.title)) + UI.chev + '</strong></span>' +
        '<span class="chip" style="color:#fff">' + UI.crown.replace('<svg', '<svg fill="#fff"') + done + ' / ' + list.length + '</span></button>' +
        '<div class="path">';
      list.forEach(function (u, i) {
        var st = unitState(u);
        var n = Math.min(lessonsOf(u), need(u));
        var off = OFFS[i % OFFS.length] * 52;
        var isCur = cur && cur.id === u.id;
        // progress ring around the current button, with a gap so it never touches it
        var ring = (isCur || st === 'started')
          ? '<svg class="pring ' + lvl + '" viewBox="0 0 108 108" aria-hidden="true"><circle class="track" cx="54" cy="54" r="49"/>' +
            (n ? '<circle class="fill" cx="54" cy="54" r="49" pathLength="100" stroke-dasharray="100" stroke-dashoffset="' + (100 * (1 - n / need(u))).toFixed(1) + '"/>' : '') + '</svg>' : '';
        html += '<div class="node-wrap' + (isCur ? ' current' : '') + (ring ? ' has-ring' : '') + '" style="transform:translateX(' + off + 'px)">' + ring +
          (isCur ? '<div class="bubble">' + t(n ? 'Weiter' : 'Start') + '</div>' : '') +
          '<button class="node ' + lvl + ' ' + (isCur && st === 'fresh' ? 'started' : st) + '" data-u="' + u.id + '" aria-label="' + esc(t('{t}, {n} von {m}', { t: u.title, n: n, m: need(u) })) + '">' + unitIcon(u, st) + '</button>' +
          '<div class="node-label"><span lang="de">' + esc(u.title) + '</span>' + (G.i18n.unitZh(u.id) ? '<small>' + esc(G.i18n.unitZh(u.id)) + '</small>' : '') + '</div></div>';
      });
      var hearts = testHearts(lv), passed = hearts > 0;
      html += '<div class="node-wrap checkpoint">' +
        '<button class="node test ' + lvl + (passed ? ' done' : '') + '" data-test="' + lv + '" aria-label="' + t('{lv}-Test', { lv: lv }) + (passed ? ', ' + t('{n} von {m} Herzen', { n: hearts, m: TEST_HEARTS }) : '') + '">' +
        '<svg viewBox="0 0 24 24">' + (passed ? UNIT_ICONS.star : '<path d="M18 4V2H6v2H2v4a4 4 0 0 0 4 4h.3A6 6 0 0 0 11 15.9V19H7v3h10v-3h-4v-3.1a6 6 0 0 0 4.7-3.9h.3a4 4 0 0 0 4-4V4zM4 8V6h2v4a2 2 0 0 1-2-2zm16 0a2 2 0 0 1-2 2V6h2z"/>') + '</svg></button>' +
        '<div class="node-label">' + t('{lv}-Test', { lv: lv }) + (passed ? '<span class="hp">' + ICON.heart + hearts + '</span>' : '') + '</div></div>';
      html += '</div></section>';
    });
    if (placementOffered()) html = '<div class="card place-card"><div class="grow"><h3>' + t('Einstufungstest') + '</h3>' +
      '<p>' + t('Höchstens {n} Fragen. Was du schon kannst, wird übersprungen.', { n: PLACE_MAX }) + '</p></div>' +
      '<button class="btn small" data-act="place">' + t('Start') + '</button></div>' + html;
    if (mockUnlocked()) html += '<div class="card place-card mock-card"><div class="grow"><h3>' + t('TestDaF-Probe') + '</h3>' +
      '<p>' + t('{n} Aufgaben · {m} Minuten', { n: 30, m: MOCK_MIN }) + '</p></div>' +
      '<button class="btn gold small" data-act="mock">' + t('Start') + '</button></div>';
    (into || view).innerHTML = '<div>' + html + '</div>';
    if (into) return;
    var pl = view.querySelector('[data-act="place"]'); if (pl) pl.onclick = startPlacement;
    var mk = view.querySelector('[data-act="mock"]'); if (mk) mk.onclick = mockSheet;
    view.querySelectorAll('[data-test]').forEach(function (b) {
      b.onclick = function () { testSheet(b.dataset.test); };
    });
    view.querySelectorAll('[data-chapters]').forEach(function (b) { b.onclick = chapterSheet; });
    view.querySelectorAll('.node[data-u]').forEach(function (b) {
      b.onclick = function () { unitSheet(unitById[b.dataset.u]); };
    });
  }
  // The learning path. Where it opens: see scrollToCurrent; it is placed before the first paint, so it never
  // shows the top and then jumps. learnPos: place it (navigation, home(), back after a while); otherwise a
  // re-render keeps the scroll position. After a lesson the path first shows the unit as it was, then the
  // progress grows (growPath).
  var learnPos = true, seenLessons = null;
  function viewLearn() {
    var sc = scroller(), keepY = sc.scrollTop, inLesson = document.body.classList.contains('in-lesson');
    stopGrow();
    var real = {}, grown = [];
    units.forEach(function (u) { real[u.id] = S.unit(u.id).lessons; });
    if (seenLessons && !inLesson) grown = units.filter(function (u) { return real[u.id] > (seenLessons[u.id] || 0); });
    var glow = pendingGlow && pendingGlow.length && !inLesson;
    if (glow || grown.length > 2 || stillMotion()) grown = [];
    if (grown.length) { shownAs = {}; grown.forEach(function (u) { shownAs[u.id] = seenLessons[u.id] || 0; }); }
    buildLearn();
    shownAs = null;
    if (!inLesson && !grown.length) seenLessons = real;
    if (glow) { var g = pendingGlow; pendingGlow = null; learnPos = false; glowPath(g); return; }
    if (grown.length) { learnPos = false; growPath(grown, real); return; }
    if (learnPos && !inLesson) { learnPos = false; scrollToCurrent(); }
    else sc.scrollTop = keepY;
  }
  function stillMotion() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  // a unit turns gold: pop, burst, the chapter's crown count bumps
  function celebrate(n) {
    n.classList.add('lit');
    var fx = document.createElement('i');
    fx.className = 'glow-burst';
    n.parentNode.appendChild(fx);
    setTimeout(function () { fx.remove(); n.classList.remove('lit'); }, 900);
    var chip = n.closest('.chapter').querySelector('.section-banner .chip');
    if (chip) { chip.classList.remove('bump'); void chip.offsetWidth; chip.classList.add('bump'); }
  }
  // After a lesson: the path shows the unit as it was, its ring fills up to the new count; a unit that is now
  // complete turns gold with a crown, then the page glides on to the next unit, which bounces once.
  // Any re-render in between starts it again from the same old state (seenLessons is only updated at the end).
  var growT = [], growEnd = null;
  function stopGrow() { growT.forEach(clearTimeout); growT = []; if (growEnd) growEnd(); }
  function later(f, ms) { growT.push(setTimeout(f, ms)); }
  function growPath(grown, real) {
    var sc = scroller(), moved = false;
    function stop() { moved = true; }
    var evs = ['wheel', 'touchstart', 'keydown'];
    evs.forEach(function (e) { window.addEventListener(e, stop, { passive: true }); });
    function nodeOf(u) { return view.querySelector('.node[data-u="' + u.id + '"]'); }
    var first = nodeOf(grown[0]);
    var y0 = first && currentScrollY(first);
    if (y0 != null) sc.scrollTop = y0;
    var mastered = grown.filter(function (u) { return real[u.id] >= need(u) && (seenLessons[u.id] || 0) < need(u); });
    later(function () {
      grown.forEach(function (u) {
        var n = nodeOf(u), ring = n && n.parentNode.querySelector('.pring');
        if (!ring) return;
        var fill = ring.querySelector('.fill');
        if (!fill) {
          fill = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          var at = { 'class': 'fill', cx: 54, cy: 54, r: 49, pathLength: 100, 'stroke-dasharray': 100, 'stroke-dashoffset': 100 };
          Object.keys(at).forEach(function (k) { fill.setAttribute(k, at[k]); });
          ring.appendChild(fill);
          void fill.getBoundingClientRect();
        }
        fill.setAttribute('stroke-dashoffset', (100 * (1 - Math.min(real[u.id], need(u)) / need(u))).toFixed(1));
        var b = n.parentNode.querySelector('.bubble');
        if (b && real[u.id] > 0) b.textContent = t('Weiter');
      });
      G.sound.tap();
    }, 350);
    // the unit turns gold where it stands: icon, colour, ring and bubble fade; nothing moves yet
    later(function () {
      mastered.forEach(function (u) {
        var n = nodeOf(u);
        if (!n) return;
        n.classList.remove('fresh', 'started');
        n.classList.add('done');
        n.innerHTML = unitIcon(u, 'done');
        n.parentNode.querySelectorAll('.pring, .bubble').forEach(function (x) { x.classList.add('fading'); });
        var chip = n.closest('.chapter').querySelector('.section-banner .chip');
        if (chip) chip.innerHTML = chip.innerHTML.replace(/\d+(?= \/ )/, function (k) { return +k + 1; });
        celebrate(n);
      });
      if (mastered.length) G.sound.tap();
    }, 1050);
    // then the path glides into its new shape (margins move smoothly) while the page scrolls to the next unit
    later(function () {
      var fin = document.createElement('div');
      buildLearn(fin);
      seenLessons = {};
      units.forEach(function (u) { seenLessons[u.id] = S.unit(u.id).lessons; });
      var cur = currentUnit(), el = cur && nodeOf(cur);
      morph(fin, true);
      var to = el && currentScrollY(el);
      morph(fin, false);
      if (to != null && !moved && Math.abs(to - sc.scrollTop) > 2) sc.scrollTo({ top: to, behavior: 'smooth' });
      later(function () {
        // the real page (same markup), kept in place
        var a = el || nodeOf(grown[0]), top = a && a.getBoundingClientRect().top;
        buildLearn();
        var b = a && nodeOf(unitById[a.dataset.u]);
        if (b && top != null) sc.scrollTop += b.getBoundingClientRect().top - top;
        if (b && cur && cur.id !== grown[0].id) {
          b.classList.add('hello');
          setTimeout(function () { b.classList.remove('hello'); }, 1400);
        }
        end();
      }, 650);
    }, mastered.length ? 1700 : 1100);
    // make the live path look like fin: classes of each unit, its ring, bubble and icon, the chapter counts.
    // instant: no transitions (to measure where things end up), then back to how it was
    function morph(fin, instant) {
      if (instant) { morph.undo = []; view.classList.add('no-tr'); }
      else if (morph.undo) { morph.undo.forEach(function (f) { f(); }); morph.undo = null; void view.offsetHeight; view.classList.remove('no-tr'); }
      var undo = instant ? function (f) { morph.undo.unshift(f); } : function () {};
      fin.querySelectorAll('.node[data-u]').forEach(function (fn) {
        var ln = nodeOf(unitById[fn.dataset.u]);
        if (!ln) return;
        var lw = ln.parentNode, fw = fn.parentNode;
        var wc = lw.className, nc = ln.className;
        if (wc !== fw.className) { lw.className = fw.className; undo(function () { lw.className = wc; }); }
        if (nc !== fn.className) { ln.className = fn.className; undo(function () { ln.className = nc; }); }
        ['.pring', '.bubble'].forEach(function (sel) {
          var lx = lw.querySelector(sel + ':not(.fading)'), fx = fw.querySelector(sel);
          if (lx && !fx) { lx.classList.add('fading'); undo(function () { lx.classList.remove('fading'); }); }
          if (!lx && fx) {
            var nx = fx.cloneNode(true);
            nx.classList.add('arriving');
            if (sel === '.pring') lw.insertBefore(nx, lw.firstChild); else lw.insertBefore(nx, ln);
            undo(function () { nx.remove(); });
          }
        });
      });
    }
    function end() { growEnd = null; evs.forEach(function (e) { window.removeEventListener(e, stop); }); }
    growEnd = end;
    later(end, 4000);
  }
  // after the placement test: the path starts at A1 and every unit marked done turns gold with a crown,
  // one after the other, the page following along; then it moves on to the unit to continue with.
  // A tap anywhere finishes it at once. Reduced motion: no animation, straight to the current unit.
  var pendingGlow = null;
  function glowPath(ids) {
    var nodes = ids.map(function (id) { return view.querySelector('.node[data-u="' + id + '"]'); }).filter(Boolean);
    if (!nodes.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { scrollToCurrent(); return; }
    var chips = {}, timer = null, i = 0;
    // back to how the units looked before the test
    nodes.forEach(function (n) {
      var u = unitById[n.dataset.u];
      n._crown = n.innerHTML;
      n.classList.remove('done');
      n.classList.add('fresh', 'pre');
      n.innerHTML = unitIcon(u, 'fresh');
      var chip = n.closest('.chapter').querySelector('.section-banner .chip');
      if (!chips[u.ch]) chips[u.ch] = { el: chip, n: parseInt(chip.textContent, 10) || 0 };
      chips[u.ch].n--;
    });
    Object.keys(chips).forEach(function (k) { setChip(chips[k]); });
    function setChip(c) { c.el.innerHTML = c.el.innerHTML.replace(/\d+(?= \/ )/, c.n); }
    var sc = scroller();
    sc.scrollTo(0, 0);
    document.documentElement.classList.add('glowing');
    var step = Math.max(110, Math.min(240, 3200 / nodes.length));
    function light(n, quiet) {
      var u = unitById[n.dataset.u], c = chips[u.ch];
      n.classList.remove('fresh', 'pre');
      n.classList.add('done');
      n.innerHTML = n._crown;
      c.n++; setChip(c);
      if (quiet) return;
      celebrate(n);
      n.scrollIntoView({ block: 'center', behavior: 'smooth' });
      G.sound.tap();
    }
    function tick() {
      if (i >= nodes.length) return end();
      light(nodes[i++]);
      timer = setTimeout(tick, step);
    }
    function end() {
      clearTimeout(timer);
      while (i < nodes.length) light(nodes[i++], true);
      document.removeEventListener('pointerdown', skip, true);
      document.documentElement.classList.remove('glowing');
      setTimeout(function () {
        var cur = currentUnit(), el = cur && view.querySelector('.node[data-u="' + cur.id + '"]');
        if (!el) return;
        scrollToCurrent(true);
        el.classList.add('hello');
        setTimeout(function () { el.classList.remove('hello'); }, 1400);
        G.sound.done();
      }, 450);
    }
    function skip(e) { if (i < nodes.length) { e.preventDefault(); e.stopPropagation(); end(); } }
    document.addEventListener('pointerdown', skip, true);
    timer = setTimeout(tick, 500);
  }
  // the learning path always opens at the unit "继续 / Continue" points to (after start, tab switch, lesson end
  // and when the app comes back after a while). Where it lands: the current chapter's banner at the top of the
  // scroll area with the unit below it, so the previous chapter's banner never shows above. Only when the unit
  // would sit under the bottom tab bar (far into a chapter) does it scroll further, putting the unit in the
  // middle of the space between the (sticky) banner and the tab bar. First chapter: the very top, so the
  // placement card stays in view. Runs again once fonts and the banner have settled, unless the learner scrolled.
  function currentScrollY(el) {
    if (!el) { var cur = currentUnit(); el = cur && view.querySelector('.node[data-u="' + cur.id + '"]'); }
    if (!el) return null;
    var wrap = el.closest('.node-wrap'), sec = el.closest('section.chapter'), banner = sec.querySelector('.section-banner');
    var sc = scroller(), isDoc = sc !== view;
    var top0 = isDoc ? 0 : sc.getBoundingClientRect().top;
    var h = isDoc ? window.innerHeight : sc.clientHeight;
    // the page fades in rising 8px (.view.enter) and the bubble bobs: measure where things sit without those
    // moving transforms, or the second, later go() in scrollToCurrent finds another spot and the page jumps
    var page = el.closest('#view > *'), lift = page ? new DOMMatrixReadOnly(getComputedStyle(page).transform).f : 0;
    function y(r) { return r - lift - top0 + sc.scrollTop; }   // viewport y → y in the scroll content
    // visible bottom: above the tab bar on phones
    var nav = document.querySelector('.sidebar'), bottom = h;
    if (nav) { var nr = nav.getBoundingClientRect(); if (nr.height && nr.top - top0 > h / 2) bottom = Math.min(h, nr.top - top0); }
    var secY = sec === view.querySelector('section.chapter') ? 0 : y(sec.getBoundingClientRect().top) - (parseFloat(getComputedStyle(sec).scrollMarginTop) || 0);
    // the unit with its "Start" bubble above and its label below
    var wr = wrap.getBoundingClientRect(), b = wrap.querySelector('.bubble');
    var bTop = b && b.offsetParent ? b.offsetParent.getBoundingClientRect().top + b.offsetTop : wr.top;
    var uTop = y(Math.min(wr.top, bTop)), uBot = y(wr.bottom);
    var max = sc.scrollHeight - h, pos = secY;
    if (uBot + 16 - secY > bottom) {
      var bannerBot = (parseFloat(getComputedStyle(banner).top) || 0) + banner.offsetHeight;
      pos = Math.max(secY, (uTop + uBot) / 2 - (bannerBot + bottom) / 2);
    }
    return Math.max(0, Math.min(max, Math.round(pos)));
  }
  function scrollToCurrent(smooth) {
    if (!currentUnit()) return;
    var sc = scroller(), moved = false;
    function stop() { moved = true; }
    function go(again) {
      if (moved || (again && smooth) || !view.querySelector('section.chapter')) return;
      var to = currentScrollY();
      if (to == null || (again && Math.abs(sc.scrollTop - to) < 2)) return;
      sc.scrollTo({ top: to, behavior: smooth ? 'smooth' : 'auto' });
    }
    ['wheel', 'touchstart', 'keydown'].forEach(function (e) { window.addEventListener(e, stop, { passive: true, once: true }); });
    go();
    setTimeout(function () { go(true); }, 300);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(function () { go(true); }, 0); });
    setTimeout(function () { ['wheel', 'touchstart', 'keydown'].forEach(function (e) { window.removeEventListener(e, stop); }); }, 1500);
  }
  var hiddenAt = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    var r = location.hash.replace(/^#\/?/, '');
    if (hiddenAt && Date.now() - hiddenAt > 5 * 60 * 1000 && r === '' && !document.body.classList.contains('in-lesson') && !document.querySelector('.scrim')) learnPos = true;
  });

  function viewUnit(id) {
    var u = unitById[id];
    if (!u) { location.hash = '#/'; return; }
    var n = Math.min(S.unit(u.id).lessons, need(u));
    var label = t(n === 0 ? 'Starten' : n < need(u) ? 'Weiter' : 'Üben');
    view.innerHTML = '<div>' +
      '<div class="page-head"><a class="icon-btn" href="#/" aria-label="' + t('Zurück') + '">' + UI.back + '</a>' +
      '<div><span class="tag' + lvc(u.level) + '">' + u.level + '</span><h1 lang="de">' + esc(u.title) + '</h1>' + (u.zh ? '<p class="h1-sub">' + esc(u.zh) + '</p>' : '') + '</div></div>' +
      '<article class="card tip">' + u.tip + '</article>' +
      '<div class="sticky-cta"><button class="btn block" data-act="go">' + label + '</button></div>' +
      '</div>';
    view.querySelector('[data-act="go"]').onclick = function () { startUnit(u); };
    wireSpeak(view);
  }

  // practice rows under the review card: mixed training, dictation
  var PR_ICON = {
    mix: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.6 9.2 5.4 4 4 5.4l5.2 5.2zM14.5 4l2 2L4 18.6 5.4 20 18 7.5l2 2V4zm.3 9.4-1.4 1.4 3.1 3.1-2 2.1H20v-5.5l-2 2z"/></svg>',
    mock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10v2h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3zm2 2v2h6V4zm-3.6 8.4L7 14l1.6-1.6L10 14l3.6-3.6L15 11.8l-5 5zM13 15h5v2h-5z"/></svg>',
    cards: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3.2 10.5h1.9l.5-1.5h2.8l.5 1.5h1.9L15 6h-1.8zm2.9-3.1.9-2.8.9 2.8zM3 7h1.5v12a.5.5 0 0 0 .5.5h12V21H5a2 2 0 0 1-2-2z"/></svg>',
    ref: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a1 1 0 0 1 1 1v9.2a6 6 0 0 0-2-1.6V9h-6v2.3a6 6 0 0 0-2 1.7v-4H5v4h5.1a6 6 0 0 0-.1 1v1H5v4h5.6a6 6 0 0 0 1.3 2H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v2h4V5zm6 0v2h8V5zm5 8a4 4 0 0 1 3.4 6.1l2.3 2.3-1.4 1.4-2.3-2.3A4 4 0 1 1 16 13zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h2v2H4zm4 0h12v2H8zM4 11h2v2H4zm4 0h12v2H8zm-4 6h2v2H4zm4 0h12v2H8z"/></svg>',
    dict: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a9 9 0 0 0-9 9v7a3 3 0 0 0 3 3h3v-8H5v-2a7 7 0 0 1 14 0v2h-4v8h3a3 3 0 0 0 3-3v-7a9 9 0 0 0-9-9z"/></svg>',
    nb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm3.4 6L8 9.4 10.6 12 8 14.6 9.4 16 12 13.4l2.6 2.6 1.4-1.4-2.6-2.6L16 9.4 14.6 8 12 10.6z"/></svg>',
    go: '<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6 8.6 7.4 13.2 12l-4.6 4.6L10 18l6-6z"/></svg>'
  };
  function practiceHTML(started, first) {
    if (!started.length && !first) return '';
    function prRow(act, ic, title, sub) {
      return '<button class="row" data-act="' + act + '"><span class="row-ic ' + ic + '">' + PR_ICON[ic] + '</span>' +
        '<span class="grow"><span class="t">' + title + '</span><span class="s">' + sub + '</span></span>' + PR_ICON.go + '</button>';
    }
    var rows = first ? [first] : [];
    if (started.length) rows.push(prRow('mixed', 'mix', t('Gemischtes Training'), t(started.length === 1 ? '{n} Einheit' : '{n} Einheiten', { n: started.length })));
    var paused = G.dictPause.clock();
    if (G.sound.canSpeak() && G.sound.hasGermanVoice() && dictationPool().length) rows.push(prRow('dict', 'dict', t('Diktat'), paused ? t('Pausiert bis {t}', { t: paused }) : t('{n} Sätze', { n: 10 })));
    rows.push(cardRowHTML());
    rows.push(mockRowHTML());
    return '<div class="list practice">' + rows.join('') + '</div>';
  }

  // Review tab: due count, practice, units weakest first (a few, then all), and a row into the mistake notebook (#/review/notebook)
  var UNITS_SHOW = 4, revAllUnits = false;
  function viewReview() {
    var due = dueCount(), dm = dueMistakes().length;
    var weak = S.weakIds(validIds()).length;
    var started = units.filter(function (u) { return S.unit(u.id).lessons > 0; })
      .map(function (u) { return { u: u, m: Math.round(mastery(u) * 100) }; })
      .sort(function (a, b) { return a.m - b.m; });
    var shown = revAllUnits ? started : started.slice(0, UNITS_SHOW);
    var nb = notebookCounts();
    var html =
      '<div class="page-head top"><h1>' + t('Wiederholen') + '</h1></div>' +
      '<div class="hero">' +
        '<div class="num' + (due ? '' : ' zero') + '">' + (due ? due : UI.check.replace('<svg', '<svg width="48" height="48" fill="currentColor"')) + '</div>' +
        '<div class="grow"><h2>' + t(due ? 'Zu wiederholen' : 'Alles erledigt') + '</h2>' +
        (weak > dm ? '<div class="sub">' + t('{n} später', { n: weak - dm }) + '</div>' : '') + '</div>' +
        (due ? '<button class="btn bad" data-act="review">' + t('Start') + '</button>' : '') +
      '</div>' +
      practiceHTML(started, nb.all ? '<a class="row" href="#/review/notebook"><span class="row-ic nb">' + PR_ICON.nb + '</span>' +
        '<span class="grow"><span class="t">' + t('Fehlerheft') + '</span><span class="s">' + t('{a} offen · {b} korrigiert', { a: nb.open, b: nb.all - nb.open }) + '</span></span>' + PR_ICON.go + '</a>' : '') +
      (started.length ? '<h2 class="section-title">' + t('Einheiten') + ' <span class="count">' + started.length + '</span></h2><div class="list units-mini">' + shown.map(function (x) {
        var u = x.u;
        return '<button class="row" data-u="' + u.id + '"><span class="tag' + lvc(u.level) + '">' + u.ch + '</span>' +
          '<span class="grow"><span class="t" lang="de">' + esc(u.title) + '</span><span class="mini-meter ' + accClass(x.m) + '"><i style="width:' + x.m + '%"></i></span></span>' +
          '<span class="pct">' + x.m + '%</span></button>';
      }).join('') + '</div>' +
      (started.length > UNITS_SHOW ? '<button class="btn ghost block small" data-act="units-all" style="margin-top:12px">' + t(revAllUnits ? 'Weniger anzeigen' : 'Alle {n} anzeigen', { n: started.length }) + '</button>' : '')
      : '<div class="empty">' + UI.book.replace('<svg', '<svg style="fill:var(--ink-3)"') + '<a class="btn" href="#/">' + t('Lernen') + '</a></div>');
    view.innerHTML = '<div>' + html + '</div>';
    var r = view.querySelector('[data-act="review"]'); if (r) r.onclick = startReview;
    var m = view.querySelector('[data-act="mixed"]'); if (m) m.onclick = startMixed;
    var dc = view.querySelector('[data-act="dict"]'); if (dc) dc.onclick = startDictation;
    var cb = view.querySelector('[data-act="cards"]'); if (cb) cb.onclick = startCards;
    var mk = view.querySelector('[data-act="mock"]'); if (mk) mk.onclick = mockSheet;
    var ua = view.querySelector('[data-act="units-all"]');
    if (ua) ua.onclick = function () { revAllUnits = !revAllUnits; var y = scroller().scrollTop; viewReview(); scroller().scrollTop = y; };
    view.querySelectorAll('[data-u]').forEach(function (b) { b.onclick = function () { unitSheet(unitById[b.dataset.u]); }; });
  }

  // ---------- mistake notebook (#/review/notebook): open ones (still in review) or learned ones, newest first ----------
  var NB_PAGE = 20, nbShown = NB_PAGE, nbFilter = 'open';
  function notebookIds() {
    var items = S.state.items;
    return Object.keys(items).filter(function (id) { return itemIndex[id] && items[id].w > 0; })
      .sort(function (a, b) { return S.state.items[b].last - S.state.items[a].last; });
  }
  function notebookCounts() {
    var ids = notebookIds();
    return { all: ids.length, open: ids.filter(function (id) { return S.state.items[id].box > 0; }).length };
  }
  function viewNotebook() {
    var all = notebookIds(), c = notebookCounts();
    if (nbFilter === 'open' && !c.open && c.all) nbFilter = 'fixed';
    var ids = all.filter(function (id) { return (S.state.items[id].box > 0) === (nbFilter === 'open'); });
    view.innerHTML = '<div>' +
      '<div class="page-head"><a class="icon-btn" href="#/review" aria-label="' + t('Zurück') + '">' + UI.back + '</a><h1>' + t('Fehlerheft') + '</h1></div>' +
      '<div class="seg small nb-filter" role="group">' + [['open', t('Offen'), c.open], ['fixed', t('Korrigiert'), c.all - c.open]].map(function (o) {
        return '<button aria-pressed="' + (nbFilter === o[0]) + '" data-nbf="' + o[0] + '">' + o[1] + ' <small>' + o[2] + '</small></button>';
      }).join('') + '</div>' +
      (ids.length ? '<div class="list nb">' + ids.slice(0, nbShown).map(function (id) {
        var info = itemIndex[id], ex = info.ex, it = S.state.items[id];
        return '<div class="nb-card ' + (it.box > 0 ? 'open' : 'fixed') + '">' +
          '<div class="nb-top"><span class="tag' + lvc(info.unit.level) + '">' + esc(info.unit.title) + '</span><span class="nb-w">×' + it.w + '</span></div>' +
          '<p lang="de" data-say="' + esc(G.fullSentence(ex)) + '">' + esc(G.answerText(ex)) + '</p>' +
          (ex.e ? '<small>' + ex.e + '</small>' : '') +
        '</div>';
      }).join('') + '</div>' : '<div class="empty">' + t('Alles erledigt') + '</div>') +
      (ids.length > nbShown ? '<button class="btn ghost block small" data-act="nb-more" style="margin-top:12px">' + t('Mehr anzeigen') + '</button>' : '') +
      '</div>';
    wireSpeak(view);
    var more = view.querySelector('[data-act="nb-more"]');
    if (more) more.onclick = function () { nbShown += NB_PAGE; var y = scroller().scrollTop; viewNotebook(); scroller().scrollTop = y; };
    view.querySelectorAll('[data-nbf]').forEach(function (b) {
      b.onclick = function () { nbFilter = b.dataset.nbf; nbShown = NB_PAGE; viewNotebook(); };
    });
  }

  function viewStats() {
    var WD = G.i18n.weekdays();
    var st = S.state, tot = st.totals;
    var acc = tot.answered ? Math.round(100 * tot.correct / tot.answered) : 0;
    var mins = Math.round(tot.ms / 60000);
    var today = S.dayKey(), goal = st.settings.goal;
    var frozen = {};
    (st.streak.frozen || []).forEach(function (k) { frozen[k] = 1; });
    var days = [], max = goal;
    for (var i = 6; i >= 0; i--) {
      var k = S.shiftDay(today, -i), v = st.days[k] || 0;
      var p = k.split('-');
      days.push({ k: k, v: v, fz: !v && frozen[k], d: WD[new Date(+p[0], +p[1] - 1, +p[2]).getDay()] });
      if (v > max) max = v;
    }
    var cal = calendarHTML(st, today, goal);
    var ws = wordStats();
    view.innerHTML = '<div>' +
      '<div class="page-head top"><h1>' + t('Statistik') + '</h1></div>' +
      streakCardHTML() +
      '<div class="stat-grid">' +
        stat(UI.bolt, st.xp, t('XP')) +
        stat(UI.lessons, tot.lessons, t('Lektionen')) +
        stat(UI.acc, acc + '%', t('Genauigkeit')) +
        stat(UI.time, mins < 60 ? t('{n} min', { n: mins }) : t('{n} h', { n: Math.round(mins / 6) / 10 }), t('Lernzeit')) +
        stat(UI.book.replace('<svg', '<svg fill="#0c8599"'), ws.seen + '<small>/' + ws.total + '</small>', t('Wörter')) +
        stat(UI.trophy.replace('<svg', '<svg fill="#f2a900"'), chapters.filter(function (c) { return S.testScore(c.id) >= S.PASS; }).length + '<small>/' + chapters.length + '</small>', t('Tests bestanden')) +
      '</div>' +
      '<div class="card"><h3>' + t('Diese Woche') + '</h3><div class="week">' + days.map(function (d) {
        var h = d.v ? Math.max(6, 100 * d.v / max) : 4;
        return '<div class="bar' + (d.v >= goal ? ' goal' : '') + (d.v ? '' : ' zero') + (d.fz ? ' fz' : '') + (d.k === today ? ' today' : '') + '">' +
          (d.fz ? '<em class="fz-mark" title="' + t('Joker') + '">' + UI.shield + '</em>' : '<em>' + (d.v || '') + '</em>') +
          '<i style="height:' + h + '%"></i><span>' + d.d + '</span></div>';
      }).join('') + '</div></div>' +
      '<div class="card" style="margin-top:16px"><h3>' + t('Lernkalender') + ' <span class="count">' + t('{n} Lerntage im letzten Jahr', { n: cal.days }) + '</span></h3>' + cal.html + '</div>' +
      '<div class="card" style="margin-top:16px"><h3>' + t('Einheiten') + '</h3><div class="prog-list">' +
        chapters.map(function (c) { return progressRow(c.id, c.units.filter(function (u) { return unitState(u) === 'done'; }).length, c.units.length, c.level); }).join('') +
      '</div></div>' +
      weakHTML() +
      '</div>';
    view.querySelector('[data-act="streak"]').onclick = jokerSheet;
    view.querySelectorAll('[data-weak]').forEach(function (b) { b.onclick = function () { startWeak(unitById[b.dataset.weak]); }; });
    view.querySelectorAll('[data-ecat]').forEach(function (b) { b.onclick = function () { startErrorType(b.dataset.ecat); }; });
  }

  // ---------- streak and freezes ("补签"): earned every S.FREEZE_EVERY days in a row, used by themselves ----------
  // Days towards the next freeze: today counts once a lesson is done; a broken streak starts from 0.
  function jokerProgress() {
    var n = S.streak(), f = S.freezes();
    return { n: n, f: f, full: f >= S.FREEZE_MAX, into: n % S.FREEZE_EVERY, left: S.FREEZE_EVERY - n % S.FREEZE_EVERY };
  }
  function shieldsHTML(f) {
    var h = '';
    for (var i = 0; i < S.FREEZE_MAX; i++) h += '<span class="shield' + (i < f ? ' on' : '') + '">' + UI.shield + '</span>';
    return '<span class="shields">' + h + '</span>';
  }
  function jokerNextHTML(j) {
    var dots = '';
    for (var i = 0; i < S.FREEZE_EVERY; i++) dots += '<i' + (i < j.into ? ' class="on"' : '') + '></i>';
    return '<span class="jk-next"><span class="jk-dots" aria-hidden="true">' + dots + '</span><span>' +
      (j.full ? t('Joker voll') : t(j.left === 1 ? 'Noch 1 Tag bis zum nächsten Joker' : 'Noch {n} Tage bis zum nächsten Joker', { n: j.left })) + '</span></span>';
  }
  function streakCardHTML() {
    var j = jokerProgress();
    return '<button class="streak-card" data-act="streak" aria-label="' + t('Serie: {n}', { n: j.n }) + ' · ' + t('Joker {a} / {b}', { a: j.f, b: S.FREEZE_MAX }) + '">' +
      '<span class="sc-top">' + UI.flame +
        '<span class="sc-num"><b>' + j.n + '</b><span>' + t('Serie') + ' · ' + t('Rekord {n}', { n: S.state.streak.best || 0 }) + '</span></span>' +
        '<span class="sc-joker">' + shieldsHTML(j.f) + '<span>' + t('Joker {a} / {b}', { a: j.f, b: S.FREEZE_MAX }) + '</span></span>' +
      '</span>' + jokerNextHTML(j) + '</button>';
  }
  function jokerSheet() {
    var j = jokerProgress();
    var s = openSheet(
      '<div class="sheet-head"><div><h2>' + t('Joker') + '</h2></div>' +
        '<button class="icon-btn" data-close aria-label="' + t('Schließen') + '">' + UI.close + '</button></div>' +
      '<div class="jk-now"><span class="jk-have">' + shieldsHTML(j.f) + '<b>' + t('Joker {a} / {b}', { a: j.f, b: S.FREEZE_MAX }) + '</b></span>' + jokerNextHTML(j) + '</div>' +
      '<ul class="jk-steps">' +
        '<li>' + t('{n} Tage in Folge lernen: ein Joker, höchstens {m}.', { n: S.FREEZE_EVERY, m: S.FREEZE_MAX }) + '</li>' +
        '<li>' + t('Einen Tag verpasst? Die nächste Lektion holt ihn automatisch nach, die Serie bleibt.') + '</li>' +
        '<li>' + t('Nachgeholte Tage sind im Kalender blau.') + '</li>' +
      '</ul>' +
      '<button class="btn block" data-act="ok" data-autofocus>' + t('Verstanden') + '</button>');
    s.el.querySelector('[data-act="ok"]').onclick = s.close;
  }

  // ---------- weak spots (stats page): accuracy by question type and by unit ----------
  // From the first-try counts kept per item (c / w). A unit needs WEAK_MIN answers before it can be listed.
  var TYPE_NAMES = { c: 'Auswahl', i: 'Lückentext', o: 'Satzbau und Übersetzung', m: 'Zuordnen', u: 'Umformung', f: 'Fehlersuche', p: 'Textlücken', d: 'Diktat' };
  var TYPE_ORDER = ['c', 'i', 'p', 'o', 'u', 'f', 'm', 'd'];
  var WEAK_MIN = 8, WEAK_SHOW = 3, WEAK_SIZE = 10;
  function accuracyStats() {
    var byUnit = {}, byType = {};
    Object.keys(S.state.items).forEach(function (id) {
      var info = itemIndex[id], it = S.state.items[id], n = (it.c || 0) + (it.w || 0);
      if (!info || !n) return;
      var u = byUnit[info.unit.id] || (byUnit[info.unit.id] = { unit: info.unit, c: 0, n: 0 });
      var y = byType[info.ex.t] || (byType[info.ex.t] = { t: info.ex.t, c: 0, n: 0 });
      u.c += it.c || 0; u.n += n; y.c += it.c || 0; y.n += n;
    });
    var types = TYPE_ORDER.filter(function (k) { return byType[k]; }).map(function (k) { return byType[k]; });
    var weak = Object.keys(byUnit).map(function (k) { return byUnit[k]; })
      .filter(function (u) { return u.n >= WEAK_MIN && u.c < u.n; })
      .sort(function (a, b) { return a.c / a.n - b.c / b.n || b.n - a.n; })
      .slice(0, WEAK_SHOW);
    return { types: types, weak: weak };
  }
  function accClass(p) { return p >= 85 ? 'ok' : p >= 65 ? 'mid' : 'low'; }
  function weakHTML() {
    var a = accuracyStats();
    if (!a.types.length) return '';
    return '<div class="card weak-card" style="margin-top:16px"><h3>' + t('Schwachstellen') + '</h3>' +
      '<div class="acc-list">' + a.types.map(function (y) {
        var p = Math.round(100 * y.c / y.n);
        return '<div class="goal-line"><span class="acc-name">' + t(TYPE_NAMES[y.t] || y.t) + '</span>' +
          '<div class="meter ' + accClass(p) + '"><i style="width:' + p + '%"></i></div><b>' + p + '%</b></div>';
      }).join('') + '</div>' +
      errorTypesHTML() +
      (a.weak.length ? '<h4>' + t('Schwächste Einheiten') + '</h4><div class="list">' + a.weak.map(function (w) {
        var p = Math.round(100 * w.c / w.n), u = w.unit;
        return '<button class="row" data-weak="' + u.id + '"><span class="tag' + lvc(u.level) + '">' + u.ch + '</span>' +
          '<span class="grow"><span class="t" lang="de">' + esc(u.title) + '</span>' +
          '<span class="mline"><span class="mini-meter ' + accClass(p) + '"><i style="width:' + p + '%"></i></span><span class="pct">' + p + '%</span></span></span>' + PR_ICON.go + '</button>';
      }).join('') + '</div>' : '') +
    '</div>';
  }
  // ---------- common mistakes (stats page): mistakes by grammar category (js/errors.js) ----------
  // Every item answered wrong at least once counts under its category; "open" ones are still in the mistake review.
  var ERR_SHOW = 4;
  function errorTypeStats() {
    var by = {};
    Object.keys(S.state.items).forEach(function (id) {
      var info = itemIndex[id], it = S.state.items[id];
      if (!info || !(it.w > 0)) return;
      var cat = G.errors.of(id, info, it);
      if (!cat) return;
      var b = by[cat] || (by[cat] = { cat: cat, n: 0, open: 0, ids: [] });
      b.n++; b.ids.push(id);
      if (it.box > 0) b.open++;
    });
    return G.errors.CATS.filter(function (c) { return by[c]; }).map(function (c) { return by[c]; })
      .sort(function (a, b) { return b.open - a.open || b.n - a.n; });
  }
  function errorTypesHTML() {
    var list = errorTypeStats().slice(0, ERR_SHOW);
    if (!list.length) return '';
    var max = list.reduce(function (m, e) { return Math.max(m, e.n); }, 1);
    return '<h4>' + t('Häufige Fehler') + '</h4><div class="list err-types">' + list.map(function (e) {
      var go = e.cat !== 'spell' || G.canDictate();
      return '<button class="row" data-ecat="' + e.cat + '"' + (go ? '' : ' disabled') + '>' +
        '<span class="grow"><span class="t">' + t(G.errors.NAMES[e.cat]) + '</span>' +
        '<span class="mline"><span class="mini-meter ' + (e.open ? 'low' : 'ok') + '"><i style="width:' + Math.round(100 * e.n / max) + '%"></i></span>' +
        '<span class="pct">' + (e.open ? t('{n} offen', { n: e.open }) : e.n) + '</span></span></span>' + (go ? PR_ICON.go : '') + '</button>';
    }).join('') + '</div>';
  }
  // 10 items of one category: open mistakes first, then other items once answered wrong,
  // then items of studied units about this category
  function startErrorType(cat) {
    var st = errorTypeStats().filter(function (e) { return e.cat === cat; })[0];
    var mine = st ? st.ids.filter(function (id) { return itemIndex[id].ex.t !== 'm' && (itemIndex[id].ex.t !== 'd' || G.canDictate()); }) : [];
    var open = G.shuffle(mine.filter(function (id) { return S.item(id).box > 0; }));
    var pick = open.slice(0, 6);
    G.shuffle(mine).forEach(function (id) { if (pick.length < WEAK_SIZE && pick.indexOf(id) < 0) pick.push(id); });
    if (pick.length < WEAK_SIZE) {
      var more = [];
      units.forEach(function (u) {
        if (!S.unit(u.id).lessons || G.errors.UNIT[u.id] !== cat) return;
        u.ids.forEach(function (id) { if (itemIndex[id].ex.t !== 'm') more.push(id); });
      });
      if (cat === 'spell' && G.canDictate()) more = dictationPool();
      G.shuffle(more).forEach(function (id) { if (pick.length < WEAK_SIZE && pick.indexOf(id) < 0) pick.push(id); });
    }
    if (pick.length) G.lesson.start({ kind: 'practice', ids: G.shuffle(pick) });
  }

  // 10 items from one unit: the most often missed first, then ones never answered right, then the rest
  function startWeak(u) {
    if (!u) return;
    var ids = u.ids.filter(function (id) { return itemIndex[id].ex.t !== 'm'; });
    function miss(id) { var it = S.item(id); return it ? (it.w || 0) - (it.c || 0) / 2 + (it.box > 0 ? 2 : 0) : -1; }
    var missed = G.shuffle(ids.filter(function (id) { var it = S.item(id); return it && it.w > 0; }))
      .sort(function (a, b) { return miss(b) - miss(a); });
    var pick = missed.slice(0, 6);
    G.shuffle(ids.filter(function (id) { var it = S.item(id); return !it || !it.c; }))
      .concat(G.shuffle(ids.slice()))
      .forEach(function (id) { if (pick.length < WEAK_SIZE && pick.indexOf(id) < 0) pick.push(id); });
    if (pick.length) G.lesson.start({ kind: 'practice', ids: G.shuffle(pick) });
  }
  // GitHub-style year calendar: one column per week (Mon–Sun), colour by XP relative to the daily goal
  var MONTHS = { en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], zh: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'] };
  function calendarHTML(st, today, goal) {
    var p = today.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]);
    var dow = (d.getDay() + 6) % 7;                 // 0 = Monday
    var WEEKS = 53;
    var start = S.shiftDay(today, -(dow + 7 * (WEEKS - 1)));
    var cells = '', months = '', lastMonth = -1, active = 0;
    var mnames = MONTHS[G.i18n.lang()];
    var frozen = {};
    (st.streak.frozen || []).forEach(function (k) { frozen[k] = 1; });
    for (var w = 0; w < WEEKS; w++) {
      var wk = S.shiftDay(start, w * 7), wp = wk.split('-'), m = +wp[1] - 1;
      months += '<span style="grid-column:' + (w + 1) + '">' + (m !== lastMonth && +wp[2] <= 7 ? mnames[m] : '') + '</span>';
      if (+wp[2] <= 7) lastMonth = m;
      for (var k = 0; k < 7; k++) {
        var key = S.shiftDay(start, w * 7 + k);
        if (key > today) { cells += '<i class="future"></i>'; continue; }
        var x = st.days[key] || 0;
        if (x) active++;
        if (!x && frozen[key]) { cells += '<i class="fz' + (key === today ? ' today' : '') + '" title="' + key + ' · ' + t('Joker') + '"></i>'; continue; }
        var lvl = x === 0 ? '' : x < goal / 2 ? 'l1' : x < goal ? 'l2' : x < goal * 2 ? 'l3' : 'l4';
        cells += '<i class="' + lvl + (key === today ? ' today' : '') + '" title="' + key + ' · ' + x + ' XP"></i>';
      }
    }
    var wd = G.i18n.weekdays();
    var html = '<div class="cal-scroll"><div class="cal">' +
      '<div class="cal-months">' + months + '</div>' +
      '<div class="cal-days"><span></span><span>' + wd[1] + '</span><span></span><span>' + wd[3] + '</span><span></span><span>' + wd[5] + '</span><span></span></div>' +
      '<div class="cal-grid">' + cells + '</div></div></div>' +
      '<div class="cal-legend">' + (st.streak.frozen && st.streak.frozen.length ? '<i class="fz"></i>' + t('Joker') + '<b class="sep"></b>' : '') +
        t('Weniger') + '<i></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>' + t('Mehr') + '</div>';
    return { html: html, days: active };
  }

  function stat(icon, val, label) {
    return '<div class="stat">' + icon + '<div><b>' + val + '</b><span>' + label + '</span></div></div>';
  }

  // ---------- vocabulary ----------
  var wf = { q: '', lv: 'all', st: 'all', shown: 120 };
  // the Words tab: progress, word cards, grammar lookup and practice; the full word list is one level down (#/words/list)
  function viewWords() {
    var ws = wordStats();
    var unseenItems = unseenWordItems().length;
    // A1 and A2 share one tile (few words)
    var levels = ['A1–2', 'B1', 'B2', 'C1'];
    view.innerHTML = '<div class="words-page">' +
      '<div class="page-head top"><h1>' + t('Wortschatz') + '</h1></div>' +
      '<div class="word-cards">' + levels.map(function (lv) {
        var b = lv === 'A1–2' ? ['A1', 'A2'].reduce(function (s, l) { var x = ws.by[l] || { total: 0, seen: 0 }; return { total: s.total + x.total, seen: s.seen + x.seen }; }, { total: 0, seen: 0 }) : ws.by[lv] || { total: 0, seen: 0 };
        if (lv === 'A1–2') return '<div class="stat wc"><span class="tag a1">' + lv + '</span><div><b>' + b.seen + ' / ' + b.total + '</b><div class="mini-meter"><i style="width:' + (100 * b.seen / Math.max(1, b.total)) + '%"></i></div></div></div>';
        return '<div class="stat wc"><span class="tag' + lvc(lv) + '">' + lv + '</span><div><b>' + b.seen + ' / ' + b.total + '</b><div class="mini-meter"><i style="width:' + (100 * b.seen / Math.max(1, b.total)) + '%"></i></div></div></div>';
      }).join('') + '</div>' +
      '<div class="list practice">' + cardRowHTML() +
        '<a class="row" href="#/words/list"><span class="row-ic list">' + PR_ICON.list + '</span><span class="grow"><span class="t">' + t('Wortliste') + '</span></span>' + PR_ICON.go + '</a>' +
        refRowHTML() + '</div>' +
      (unseenItems ? '<button class="row" data-act="words-go"><span class="grow"><span class="t">' + t('Neue Wörter üben') + '</span><span class="s" style="display:block">' + t('{n} Übungen mit neuen Wörtern', { n: unseenItems }) + '</span></span><span class="btn small">' + t('Start') + '</span></button>' : '') +
      '</div>';
    var go = view.querySelector('[data-act="words-go"]'); if (go) go.onclick = startWords;
    view.querySelector('[data-act="cards"]').onclick = startCards;
  }
  function viewWordList() {
    var ws = wordStats(), seen = S.state.words || {};
    var levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
    var q = wf.q.trim().toLowerCase();
    var rows = G.vocab.list.filter(function (w) {
      if (wf.lv !== 'all' && w.lv !== wf.lv) return false;
      if (wf.st === 'new' && seen[w.id]) return false;
      if (wf.st === 'seen' && !seen[w.id]) return false;
      return !q || w.de.toLowerCase().indexOf(q) >= 0 || w.zh.indexOf(q) >= 0;
    });
    function seg(name, opts, cur) {
      return '<div class="seg small" role="group">' + opts.map(function (o) {
        return '<button aria-pressed="' + (o[0] === cur) + '" data-wf="' + name + '" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div>';
    }
    view.innerHTML = '<div class="words-page">' +
      '<div class="page-head"><a class="icon-btn" href="#/words" aria-label="' + t('Zurück') + '">' + UI.back + '</a><h1>' + t('Wortliste') + '</h1></div>' +
      '<div class="word-tools">' +
        '<input type="search" class="search" enterkeyhint="search" placeholder="' + t('Suchen') + '" aria-label="' + t('Suchen') + '" value="' + esc(wf.q) + '">' +
        '<div class="word-filter">' +
          '<div class="ltabs" role="tablist">' + [['all', t('Alle'), ws.total]].concat(levels.map(function (lv) { return [lv, lv, (ws.by[lv] || {}).total || 0]; })).map(function (o) {
            return '<button role="tab" aria-selected="' + (wf.lv === o[0]) + '" data-wf="lv" data-v="' + o[0] + '">' + o[1] + '<small>' + o[2] + '</small></button>';
          }).join('') + '</div>' +
          '<button class="fchip" aria-pressed="' + (wf.st === 'new') + '" data-wf="st" data-v="' + (wf.st === 'new' ? 'all' : 'new') + '">' + t('Nur neue') + '</button>' +
        '</div>' +
      '</div>' +
      (rows.length ? '<div class="word-list">' + rows.slice(0, wf.shown).map(function (w) {
        var n = seen[w.id] || 0;
        return '<div class="wrow' + (n ? ' seen' : '') + '"><span class="tag' + lvc(w.lv) + '">' + w.lv + '</span>' +
          '<p class="w-de" lang="de" data-say="' + esc(w.de) + '">' + esc(w.de) + '</p><span class="w-zh">' + esc(w.zh) + '</span>' +
          '<span class="w-n">' + (n ? '×' + n : '') + '</span></div>';
      }).join('') + '</div>' : '<div class="empty">' + t('Keine Treffer') + '</div>') +
      (rows.length > wf.shown ? '<button class="btn ghost block small" data-act="w-more" style="margin-top:12px">' + t('Mehr anzeigen') + '</button>' : '') +
      '</div>';
    wireSpeak(view);
    var more = view.querySelector('[data-act="w-more"]');
    if (more) more.onclick = function () { wf.shown += 200; var y = scroller().scrollTop; viewWordList(); scroller().scrollTop = y; };
    view.querySelectorAll('[data-wf]').forEach(function (b) {
      b.onclick = function () { wf[b.dataset.wf] = b.dataset.v; wf.shown = 120; viewWordList(); };
    });
    var inp = view.querySelector('.search');
    // the list is redrawn with its field: wait until an input method (Pinyin) has finished the word
    inp.addEventListener('compositionend', search);
    inp.oninput = function (e) { if (!e.isComposing) search(); };
    function search() {
      if (inp.value === wf.q || !inp.isConnected) return;
      wf.q = inp.value; wf.shown = 120;
      var pos = inp.selectionStart;
      viewWordList();
      var again = view.querySelector('.search');
      again.focus(); again.setSelectionRange(pos, pos);
    }
  }

  // ---------- grammar reference (js/data/ref.js) ----------
  // tables to look things up; the search keeps the rows that contain the text (umlauts may be typed as ae / oe / ue / ss)
  var refQ = '';
  function refCell(c, de) {
    if (Array.isArray(c)) return esc(c[G.i18n.lang() === 'zh' ? 0 : 1]);
    return de ? '<span lang="de">' + esc(c).replace(/\*([^*]+)\*/g, '<b class="k">$1</b>') + '</span>' : esc(c);
  }
  function fold(s) { return String(s).toLowerCase().replace(/\*/g, '').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss'); }
  function refHTML() {
    var q = fold(refQ.trim()), zh = G.i18n.lang() === 'zh', shown = 0;
    var html = (window.GRAMMATIK_REF || []).map(function (sec) {
      var title = sec.title[zh ? 0 : 1];
      var rows = sec.rows.filter(function (r) {
        return !q || fold(title).indexOf(q) >= 0 || r.some(function (c) { return fold(Array.isArray(c) ? c.join(' ') : c).indexOf(q) >= 0; });
      });
      if (!rows.length) return '';
      shown++;
      return '<section class="card tip ref-sec" id="ref-' + sec.id + '"><h4>' + esc(title) + '</h4><div class="tbl"><table>' +
        '<tr>' + sec.cols.map(function (c) { return '<th>' + refCell(c) + '</th>'; }).join('') + '</tr>' +
        rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return (i === 0 ? '<th scope="row">' : '<td>') + refCell(c, true) + (i === 0 ? '</th>' : '</td>'); }).join('') + '</tr>'; }).join('') +
        '</table></div>' + (sec.note && !q ? '<p class="ref-note">' + esc(sec.note[zh ? 0 : 1]) + '</p>' : '') + '</section>';
    }).join('');
    return shown ? html : '<div class="empty">' + t('Keine Treffer') + '</div>';
  }
  function viewRef() {
    view.innerHTML = '<div class="ref-page">' +
      '<div class="page-head"><a class="icon-btn" href="#/words" aria-label="' + t('Zurück') + '">' + UI.back + '</a><h1>' + t('Grammatik nachschlagen') + '</h1></div>' +
      '<div class="word-tools"><input type="search" class="search" enterkeyhint="search" placeholder="' + t('Suchen') + '" aria-label="' + t('Suchen') + '" value="' + esc(refQ) + '"></div>' +
      '<div class="ref-list">' + refHTML() + '</div></div>';
    var inp = view.querySelector('.search'), list = view.querySelector('.ref-list');
    inp.oninput = function () { refQ = inp.value; list.innerHTML = refHTML(); };
  }

  // switching advanced mode on: a short full-screen flare; tap or Esc ends it early
  function modeBurst() {
    var old = document.querySelector('.mode-burst');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'mode-burst';
    el.setAttribute('role', 'status');
    el.innerHTML = '<div class="mb-core">' +
        '<i class="mb-ring"></i><i class="mb-ring r2"></i>' +
        '<span class="mb-flame">' + ICON.flame + '</span>' +
        Array.apply(null, Array(12)).map(function (_, i) { return '<i class="mb-spark" style="--a:' + (i * 30) + 'deg;--d:' + (70 + (i % 3) * 22) + 'px"></i>'; }).join('') +
      '</div>' +
      '<b class="mb-title">' + t('Profi-Modus') + '</b>' +
      '<span class="mb-sub">' + t('Mehr Übersetzen und Diktat') + '</span>';
    document.body.appendChild(el);
    G.sound.haptic([20, 40, 60]);
    G.sound.done();
    var gone = false;
    function end() {
      if (gone) return;
      gone = true;
      document.removeEventListener('keydown', onKey);
      el.classList.add('out');
      setTimeout(function () { el.remove(); }, 380);
    }
    function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') end(); }
    el.onclick = end;
    document.addEventListener('keydown', onKey);
    setTimeout(end, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1200 : 1900);
  }

  function viewSettings() {
    var s = S.state.settings;
    function seg(name, opts, cur) {
      return '<div class="seg small" role="group" aria-label="' + name + '">' + opts.map(function (o) {
        return '<button aria-pressed="' + (String(o[0]) === String(cur)) + '" data-set="' + name + '" data-v="' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div>';
    }
    function sw(key, label) {
      return '<label class="setting sw-row" for="sw-' + key + '"><span>' + label + '</span><span class="switch"><input type="checkbox" role="switch" id="sw-' + key + '" data-sw="' + key + '"' + (s[key] ? ' checked' : '') + '><i aria-hidden="true"></i></span></label>';
    }
    view.innerHTML = '<div>' +
      '<div class="page-head top"><h1>' + t('Einstellungen') + '</h1></div>' +
      '<div class="list">' +
        '<div class="setting"><span>' + t('Sprache') + '</span>' + seg('lang', [['zh', '中文'], ['en', 'English']], G.i18n.lang()) + '</div>' +
        '<div class="setting"><span>' + t('Tagesziel') + '</span>' + seg('goal', [[10, '10'], [20, '20'], [30, '30'], [50, '50']], s.goal) + '</div>' +
        sw('hard', t('Profi-Modus')) +
        sw('sound', t('Töne')) +
        (G.sound.canSpeak() ? sw('tts', t('Vorlesen')) : '') +
        (G.sound.canSpeak() && s.tts ? sw('autoSpeak', t('Nach jeder Antwort vorlesen')) : '') +
        (G.sound.canSpeak() && G.sound.voicesLoaded() && !G.sound.hasGermanVoice() ? '<div class="setting"><span>' + t('Diktat') + '<small>' + t('Keine deutsche Stimme auf diesem Gerät') + '</small></span></div>' : '') +
        (G.dictPause.until() ? '<div class="setting"><span>' + t('Diktat') + '<small>' + t('Pausiert bis {t}', { t: G.dictPause.clock() }) + '</small></span><button class="btn ghost small" data-act="dict-resume">' + t('Wieder einschalten') + '</button></div>' : '') +
        (G.sound.canVibrate() ? sw('haptic', t('Vibration')) : '') +
        sw('reviewBadge', t('Wiederholungs-Hinweis')) +
        '<div class="setting"><span>' + t('Design') + '</span>' + seg('theme', [['auto', t('Auto')], ['light', t('Hell')], ['dark', t('Dunkel')]], s.theme) + '</div>' +
      '</div>' +
      '<div class="list" style="margin-top:12px"><div class="setting"><span>' + t('Neu einstufen') + '<small>' + t('Einstufungstest noch einmal machen. Fortschritt wird nicht gelöscht.') + '</small></span>' +
        '<button class="btn ghost small" data-act="replace">' + t('Start') + '</button></div></div>' +
      '<h2 class="section-title">' + t('Daten') + ' <button class="info" data-tip="' + t('Fortschritt wird nur in diesem Browser gespeichert. Mit Export/Import oder QR-Code auf ein anderes Gerät übertragen.') + '" aria-label="' + t('Info: Fortschritt wird nur in diesem Browser gespeichert') + '">i</button></h2>' +
      backupRow() +
      '<div class="btn-row">' +
        '<button class="btn ghost small' + (G.backup.needsExport() ? ' has-dot' : '') + '" data-act="export">' + t('Exportieren') + '</button>' +
        '<button class="btn ghost small" data-act="import">' + t('Importieren') + '</button>' +
        '<input type="file" accept="application/json,.json" hidden data-file>' +
      '</div>' +
      '<div class="btn-row sync-row">' +
        '<button class="btn ghost small" data-sync="send">' + t('QR-Code zeigen') + '</button>' +
        (G.sync.canScan() ? '<button class="btn ghost small" data-sync="scan">' + t('QR-Code scannen') + '</button>' : '') +
        '<button class="btn ghost small" data-sync="pin">' + t('Code eingeben') + '</button>' +
      '</div>' +
      '<div class="danger-zone">' +
        '<p>' + t('Zurücksetzen löscht XP, Serie und den gesamten Lernfortschritt unwiderruflich.') + '</p>' +
        '<button class="btn ghost danger small" data-act="reset">' + t('Fortschritt zurücksetzen') + '</button>' +
      '</div>' +
      '<p class="app-version">Umlaut ' + VERSION + ' · ' + t('Beta') + '</p>' +
      '</div>';
    // screen-size numbers for checking the iOS keyboard bug (js/viewport.js)
    view.querySelector('.app-version').onclick = function () { if (G.viewport) toast(G.viewport.info()); };
    view.querySelectorAll('[data-set]').forEach(function (b) {
      b.onclick = function () {
        var k = b.dataset.set, v = b.dataset.v;
        S.set(k, k === 'goal' ? +v : v);
        if (k === 'theme') applyTheme();
        if (k === 'lang') { S.flush(); location.reload(); return; }
        refresh();
      };
    });
    view.querySelectorAll('[data-sw]').forEach(function (i) {
      i.onchange = function () {
        var k = i.dataset.sw;
        S.set(k, i.checked);
        if (i.checked && k === 'sound') G.sound.ok();
        if (i.checked && k === 'hard') modeBurst();
        if (i.checked && (k === 'tts' || k === 'autoSpeak')) G.sound.speak('Hallo! Viel Spaß beim Lernen.');
        if (k === 'tts' || k === 'reviewBadge') refresh();
      };
    });
    view.querySelector('[data-act="replace"]').onclick = replace;
    var dr = view.querySelector('[data-act="dict-resume"]');
    if (dr) dr.onclick = function () { G.dictPause.clear(); refresh(); };
    view.querySelector('[data-act="export"]').onclick = function () {
      var name = 'umlaut-' + S.dayKey() + '.json', json = S.exportJSON();
      var touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
      var file = null;
      try { file = new File([json], name, { type: 'application/json' }); if (!(touch && navigator.canShare && navigator.canShare({ files: [file] }))) file = null; } catch (e) { file = null; }
      if (!file) return download(name, json);
      // phones and tablets: system share sheet (on iPad a popover next to the button)
      shareFile(file, name, json);
    };
    function shareFile(f, name, json) {
      return navigator.share({ files: [f] }).then(function () { G.backup.exported(); refresh(); }, function (e) { if (!e || e.name !== 'AbortError') download(name, json); });
    }
    function download(name, json) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
      a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      G.backup.exported(); refresh();
    }
    var bk = view.querySelector('[data-backup]');
    if (bk) bk.onclick = function () {
      var a = bk.dataset.backup, B = G.backup;
      (a === 'choose' ? B.choose() : a === 'resume' ? B.resume() : (B.stop(), Promise.resolve(true)))
        .then(function (ok) { if (ok && a !== 'stop') toast(t('Gesichert')); refresh(); });
    };
    view.querySelectorAll('[data-sync]').forEach(function (b) { b.onclick = function () { G.sync[b.dataset.sync](); }; });
    var file = view.querySelector('[data-file]');
    view.querySelector('[data-act="import"]').onclick = function () { file.click(); };
    file.onchange = function () {
      var f = file.files[0]; if (!f) return;
      importDlg().then(function (how) {
        if (!how) { file.value = ''; return; }
        f.text().then(function (txt) {
          try {
            if (how === 'merge') S.mergeJSON(txt); else S.importJSON(txt);
            applyTheme(); G.i18n.applyStatic(); refresh(); toast(t(how === 'merge' ? 'Zusammengeführt' : 'Importiert'));
          } catch (e) { toast(t('Ungültige Datei')); }
          file.value = '';
        });
      });
    };
    view.querySelector('[data-act="reset"]').onclick = function () {
      confirmDlg({ title: t('Alles zurücksetzen?'), text: t('XP, Serie und Lernfortschritt werden unwiderruflich gelöscht.'), ok: t('Löschen'), danger: true })
        .then(function (yes) { if (yes) { S.reset(); refresh(); toast(t('Zurückgesetzt')); } });
    };
  }

  function backupRow() {
    var B = G.backup;
    if (!B || !B.supported) return '';
    var st = B.status(), act, label, sub = '';
    if (!st.on) { act = 'choose'; label = t('Datei wählen'); }
    else if (st.perm !== 'granted') { act = 'resume'; label = t('Fortsetzen'); sub = st.name || ''; }
    else {
      act = 'stop'; label = t('Aus');
      var d = st.last ? new Date(st.last) : null;
      sub = (st.name || '') + (d ? ' · ' + (S.dayKey(d) === S.dayKey() ? '' : d.toLocaleDateString() + ' ') + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '');
    }
    return '<div class="setting backup-row"><span>' + t('Automatische Sicherung') + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' +
      '<button class="btn ghost small" data-backup="' + act + '">' + label + '</button></div>';
  }

  // ---------- router ----------
  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/');
    var r = parts[0] || 'learn';
    var nav = r === 'ref' ? 'words' : /^(review|stats|words|settings)$/.test(r) ? r : 'learn';
    renderChrome(nav);   // first: the path is placed below the top bar, so its height (--tb) must be known
    if (r === 'unit') viewUnit(parts[1]);
    else if (r === 'review') { if (parts[1] === 'notebook') viewNotebook(); else viewReview(); }
    else if (r === 'stats') { viewStats(); var cs = view.querySelector('.cal-scroll'); if (cs) cs.scrollLeft = cs.scrollWidth; }
    else if (r === 'words') { if (parts[1] === 'list') viewWordList(); else viewWords(); }
    else if (r === 'ref') viewRef();
    else if (r === 'settings') viewSettings();
    else viewLearn();
    return (r === 'words' || r === 'review') && parts[1] ? r + '/' + parts[1] : r;
  }
  // tablets scroll #view (see the tablet rules in css/app.css); phones and desktops scroll the document
  function scroller() {
    var v = document.getElementById('view');
    return getComputedStyle(v).overflowY === 'auto' ? v : (document.scrollingElement || document.documentElement);
  }
  var lastRoute = null;
  function onHash() {
    learnPos = true;
    var r = route();
    if (r !== lastRoute) {
      if (r !== 'learn') scroller().scrollTop = 0;
      // fade the new page in (only on navigation, not on re-renders of the same page)
      if (lastRoute !== null) {
        view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter');
        clearTimeout(onHash._t); onHash._t = setTimeout(function () { view.classList.remove('enter'); }, 320);
      }
      lastRoute = r;
    }
  }
  // the texts are loaded for one language at the start: progress with another one (import, other tab) needs a reload
  var startLang = G.i18n.lang();
  function refresh() {
    if (G.i18n.lang() !== startLang) { S.flush(); location.reload(); return; }
    route();
  }

  // browser / Android bars follow the effective theme
  var darkMQ = window.matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    var t = S.state.settings.theme;
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
    var dark = t === 'dark' || (t !== 'light' && darkMQ.matches);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    var old = document.querySelector('meta[name="theme-color"]');
    var meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = dark ? '#12141a' : '#f6f7fb';
    if (old) old.replaceWith(meta); else document.head.appendChild(meta);
  }
  if (darkMQ.addEventListener) darkMQ.addEventListener('change', applyTheme);

  // back to the learning path, scrolled to the current unit
  function home() {
    learnPos = true;
    if (location.hash.replace(/^#\/?/, '') !== '') location.replace('#/');
    else refresh();
  }
  // progress came in from another tab: redraw, but never under an open lesson, sheet or text field
  function changed() {
    var a = document.activeElement;
    if (document.querySelector('.scrim, .onboard') || document.body.classList.contains('in-lesson') || a && /^(INPUT|TEXTAREA)$/.test(a.tagName)) return;
    refresh();
  }
  G.app = { refresh: refresh, changed: changed, toast: toast, home: home, scroller: scroller };
  // phones: while the keyboard is open, newer iOS shrinks the page and fixed bars ride up on top of it.
  // Hide the bottom tab bar (and sticky buttons) as long as a text field outside the lesson has focus.
  (function () {
    var touch = window.matchMedia('(hover: none) and (pointer: coarse)');
    function isField(el) { return el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && /^(text|search|email|number)?$/.test(el.type || ''))); }
    function sync() {
      var a = document.activeElement;
      document.documentElement.classList.toggle('kb-open', touch.matches && isField(a) && !a.closest('#lesson'));
    }
    document.addEventListener('focusin', function (e) {
      sync();
      // the search box moves to the top so the results have room above the keyboard
      if (touch.matches && e.target.classList && e.target.classList.contains('search'))
        setTimeout(function () { e.target.scrollIntoView({ block: 'start' }); }, 250);
    });
    document.addEventListener('focusout', function () { setTimeout(sync, 60); });
    // the keyboard's search key closes the keyboard so the results are fully visible
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('search')) { e.preventDefault(); e.target.blur(); }
    });
  })();
  // no pinch / double-tap zoom (Safari ignores user-scalable=no, so stop its gesture events too)
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false });
  });
  document.addEventListener('touchmove', function (e) { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
  if (G.backup) G.backup.onChange(function () { if (/settings/.test(location.hash)) refresh(); });
  document.addEventListener('touchstart', function () {}, { passive: true });
  document.addEventListener('contextmenu', function (e) {
    if (e.target.closest && e.target.closest('button, a, .tile, .opt, .node, img, .nav-link')) e.preventDefault();
  });
  applyTheme();
  G.i18n.applyStatic();
  window.addEventListener('hashchange', onHash);
  window.addEventListener('resize', function () { document.documentElement.style.setProperty('--tb', topbar.offsetHeight + 'px'); });
  onHash();
  placementWelcome();
  S.onSaveError(function () { toast(t('Fortschritt nicht gespeichert. Bitte exportieren')); });
  if (S.broken) confirmDlg({ title: t('Fortschritt nicht lesbar'), text: t('Die alten Daten sind aufbewahrt. Eine Sicherung lässt sich importieren.'), ok: t('Importieren'), cancel: t('Schließen') })
    .then(function (yes) { if (yes) location.hash = '#/settings'; });
  // keep "due" counts fresh when returning to the app
  document.addEventListener('visibilitychange', function () { if (!document.hidden && !G.lesson.active) refresh(); });

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
    // the cache answers every start, so a new version arrives in the background. When it takes over:
    // right after opening and outside a lesson, reload at once (from the cache, fast); otherwise it is used next time.
    var opened = Date.now(), hadSW = !!navigator.serviceWorker.controller;
    if (navigator.serviceWorker.addEventListener) navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadSW) return;
      if (Date.now() - opened < 15000 && !G.lesson.active) location.reload();
      else toast(t('Neue Version beim nächsten Öffnen'));
    });
  }
})();
