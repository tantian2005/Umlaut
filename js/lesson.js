/* Lesson engine: exercise rendering, checking, feedback, results */
(function () {
  'use strict';
  var S = G.store;
  var tr = function (k, v) { return G.t(k, v); };
  var root = document.getElementById('lesson');
  var LESSON_SIZE = 8;
  var UMLAUTS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

  var ICON = {
    close: '<svg viewBox="0 0 24 24"><path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z"/></svg>',
    ok: '<svg viewBox="0 0 24 24"><path d="M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6L21 7.5l-1.4-1.4z"/></svg>',
    bad: '<svg viewBox="0 0 24 24"><path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z"/></svg>',
    speak: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M5 3h11a3 3 0 0 1 3 3v15H7a2 2 0 0 1-2-2zm2 14v2h10v-2zM8 7v2h8V7zm0 4v2h6v-2z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21 10.3 19.5C5 14.7 2 12 2 8.4 2 5.5 4.3 3.2 7.2 3.2c1.9 0 3.7 1 4.8 2.5 1.1-1.5 2.9-2.5 4.8-2.5C19.7 3.2 22 5.5 22 8.4c0 3.6-3 6.3-8.3 11.1z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24"><path d="M18 4V2H6v2H2v4a4 4 0 0 0 4 4h.3A6 6 0 0 0 11 15.9V19H7v3h10v-3h-4v-3.1a6 6 0 0 0 4.7-3.9h.3a4 4 0 0 0 4-4V4zM4 8V6h2v4a2 2 0 0 1-2-2zm16 0a2 2 0 0 1-2 2V6h2z"/></svg>',
    flame: '<svg viewBox="0 0 24 24"><path fill="#ff7a1a" d="M13.5 1s1 3.5-1.6 7.2C10 11 8 10 8 7.5 5.6 9.6 4 12.6 4 15.5 4 19.6 7.6 23 12 23s8-3.4 8-7.5C20 8.6 13.5 1 13.5 1z"/><path fill="#ffc233" d="M12 23c-2.4 0-4-1.7-4-4 0-2.6 2.5-4.6 3.3-7 1 1.5 4.7 3.6 4.7 7 0 2.3-1.6 4-4 4z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>',
    target: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 17a7 7 0 1 1 7-7 7 7 0 0 1-7 7zm0-11a4 4 0 1 0 4 4 4 4 0 0 0-4-4zm0 6a2 2 0 1 1 2-2 2 2 0 0 1-2 2z"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8zm1-13h-2v6l5 3 1-1.7-4-2.3z"/></svg>'
  };
  G.ICON = ICON;
  // a row of hearts (chapter test); the red heart is two halves over a grey one, so a lost heart can break apart
  G.heartsHTML = function (left, all) {
    var h = '';
    for (var i = 0; i < all; i++) h += '<span class="heart' + (i < left ? '' : ' lost') + '">' + ICON.heart + '<i>' + ICON.heart + '</i><i>' + ICON.heart + '</i></span>';
    return '<span class="hearts" role="img" aria-label="' + tr('{n} von {m} Herzen', { n: left, m: all }) + '">' + h + '</span>';
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  G.esc = esc;

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  G.shuffle = shuffle;

  // ---------- answer normalisation ----------
  function norm(s) {
    return String(s).replace(/[’‘`´]/g, "'").replace(/[„“”]/g, '"')
      .replace(/\s+/g, ' ').trim().replace(/^[.!?,;:]+|[.!?,;:]+$/g, '').trim().toLowerCase();
  }
  function translit(s) {
    return s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  }
  function arr(a) { return Array.isArray(a) ? a : [a]; }

  // ---------- capitals ----------
  // Only the case is wrong ("hund" for "Hund", or the Pencil wrote "Sie" for "sie"): the answer counts, and the
  // feedback shows the right spelling. freeFirst: the first word may be either way (a gap at the start of a sentence).
  function bare(w) { return w.replace(/^[„“"'(\[«‚]+|[.,!?;:“”"')\]»‘]+$/g, ''); }
  function caseWords(given, ref, freeFirst) {
    var u = String(given).trim().split(/\s+/).map(bare).filter(Boolean), a = String(ref).trim().split(/\s+/).map(bare).filter(Boolean), out = [];
    if (u.length !== a.length) return out;
    for (var i = 0; i < a.length; i++) {
      if (u[i] === a[i] || u[i].toLowerCase() !== a[i].toLowerCase()) continue;
      if (i === 0 && freeFirst && u[i].slice(1) === a[i].slice(1)) continue;
      out.push(a[i]);
    }
    return out;
  }
  function caseNote(words) {
    words = words.filter(function (w, i) { return words.indexOf(w) === i; });
    return words.length ? tr('Groß- und Kleinschreibung: {a}', { a: words.join(', ') }) : null;
  }
  // the accepted answer this one matches (case and ä/ae aside), and what to say about how it was written
  function matchAnswer(value, answers, freeFirst) {
    var v = norm(value), i;
    for (i = 0; i < answers.length; i++) if (v === norm(answers[i])) return { ok: true, note: caseNote(caseWords(value, answers[i], freeFirst)), fix: caseWords(value, answers[i], freeFirst) };
    for (i = 0; i < answers.length; i++) if (translit(v) === translit(norm(answers[i]))) return { ok: true, note: tr('Schreibweise: {a}', { a: answers[i] }), fix: [] };
    return { ok: false, fix: [] };
  }
  function addNote(r, note) { if (note) r.note = r.note ? r.note + ' ' + note : note; return r; }
  // a gap right at the start of a sentence: its first letter is a capital there, small elsewhere
  function gapAtStart(q, k) { var b = String(q).split('___')[k || 0] || ''; return /(^|[.!?:]\s*)["„“'(]*\s*$/.test(b); }

  // Sentences start with a capital. The keyboard does this by itself (autocapitalize), the Pencil (Scribble),
  // a hardware keyboard and pasting do not: fix only the letters just written, never ones the learner changed back.
  var ABBR = /^(([A-Za-zÄÖÜäöü]\.)+|\d+\.|(bzw|ca|usw|etc|ggf|evtl|vgl|Nr|Dr|Hr|Fr|St)\.)$/;
  function sentenceStart(v, p) {
    var before = v.slice(0, p), b = before.replace(/["„“'(«‚\s]+$/, '');
    if (!b) return true;
    return /[.!?]$/.test(b) && /\s["„“'(«‚]*$/.test(before) && !ABBR.test(b.split(/\s+/).pop());
  }
  function capitalizeSentences(ta, e) {
    if (!e || !/^insert/.test(e.inputType || '') || e.isComposing) return;
    var v = ta.value, end = ta.selectionEnd, n = e.data ? e.data.length : 1, from = Math.max(0, end - n), out = v;
    for (var p = from; p < end; p++) {
      var c = out.charAt(p);
      if (c !== c.toLowerCase() || c === c.toUpperCase() || !sentenceStart(out, p)) continue;
      out = out.slice(0, p) + c.toUpperCase() + out.slice(p + 1);
    }
    if (out === v) return;
    var s0 = ta.selectionStart;
    ta.value = out;
    ta.setSelectionRange(s0, end);
  }

  // ---------- picking ----------
  // difficulty grows lesson by lesson: choice/matching → gap filling & sentence building → translation
  var STAGE_BONUS = [{ c: 3, m: 2, i: 1, o: 0, u: -2, f: -2, p: -2 }, { c: 1, m: 0.5, i: 2.5, o: 2.5, u: 2, f: 2, p: 2 }, { c: 0, m: 0, i: 2.5, o: 3, u: 3, f: 2.5, p: 3 }];
  var RANK = { m: 0, c: 1, i: 2, f: 2.5, o: 3, u: 3.2, p: 3.4, d: 3.5 };
  function stageOf(unit) { return Math.min(S.unit(unit.id).lessons, 2); }
  function pickForUnit(unit) {
    var ids = unit.ids.slice();
    var bonus = STAGE_BONUS[stageOf(unit)];
    var scored = ids.map(function (id) {
      var ex = G.itemIndex[id].ex, it = S.item(id), s = Math.random() * 2 + (bonus[ex.t] || 0);
      // C1: long, exam-style sentences come up more often
      if (unit.level === 'C1') s += Math.min(((ex.q || ex.a || '').length) / 70, 2.5);
      if (!it) s += 5;
      else {
        if (it.box > 0) s += 4;
        s += Math.min(it.w, 3) - Math.min(it.c, 3) * 0.6;
      }
      return { id: id, s: s };
    });
    scored.sort(function (a, b) { return b.s - a.s; });
    // per-stage mix: how many of each type at most (filled by priority, then topped up freely)
    var CAPS = [{ c: 4, m: 1, i: 2, o: 1, u: 0, f: 0, p: 0 }, { c: 3, m: 1, i: 2, o: 1, u: 2, f: 1, p: 1 }, { c: 2, m: 0, i: 2, o: 2, u: 3, f: 1, p: 1 }][stageOf(unit)];
    // Questions not met yet come first, so a unit shows (almost) all of its questions before any comes back:
    // the type mix (caps) only orders them. Then questions already answered, those answered longest ago first.
    var size = Math.min(LESSON_SIZE, ids.length), used = { c: 0, m: 0, i: 0, o: 0, u: 0, f: 0, p: 0 }, pick = [];
    function allowed(t) { return t !== 'm' && (t !== 'u' && t !== 'f' && t !== 'p' || stageOf(unit) > 0); }
    function fill(list, capped) {
      list.forEach(function (x) {
        var t = G.itemIndex[x.id].ex.t;
        if (pick.length >= size || pick.indexOf(x.id) >= 0) return;
        if (capped ? used[t] < CAPS[t] : allowed(t)) { pick.push(x.id); used[t]++; }
      });
    }
    var fresh = scored.filter(function (x) { return !S.item(x.id); });
    var met = scored.filter(function (x) { return S.item(x.id); }).sort(function (a, b) {
      // mistakes not fixed yet before the rest; otherwise the one answered longest ago
      var A = S.item(a.id), B = S.item(b.id);
      return (B.box > 0) - (A.box > 0) || (A.last || 0) - (B.last || 0);
    });
    fill(fresh, true);
    fill(fresh, false);
    fill(met, true);
    fill(met, false);
    // dictation from the second lesson on, sentences of this unit already answered correctly:
    // one per lesson; in advanced mode one per lesson already passed (up to two)
    // A1/A2: fewer, from the third lesson on, one at most (also in advanced mode)
    var aLv = /^A/.test(unit.level);
    var nD = !canDictate() || stageOf(unit) < (aLv ? 2 : 1) ? 0 : hardMode() && !aLv ? stageOf(unit) : 1;
    if (nD && unit.dIds) {
      var pool = unit.dIds.filter(function (id) { var src = S.item(G.itemIndex[id].ex.src); return src && src.c > 0; });
      var dPick = G.shuffle(pool).slice(0, nD);
      if (dPick.length) pick = pick.slice(0, Math.max(1, pick.length - dPick.length)).concat(dPick);
    }
    // easy → hard inside the lesson
    var key = {};
    pick.forEach(function (id) { key[id] = RANK[G.itemIndex[id].ex.t] + Math.random() * 0.9; });
    return pick.sort(function (a, b) { return key[a] - key[b]; });
  }

  // ---------- lesson state ----------
  var L = null;
  // exercises (G.itemIndex) and word cards (G.cardIndex, app.js) share the lesson screen
  function info(id) { return G.itemIndex[id] || (G.cardIndex && G.cardIndex[id]); }
  var infoOf = info;

  // tests (chapter test, placement test): no grammar tip, a wrong answer is not repeated
  function testLike() { return !!L && (L.kind === 'test' || L.kind === 'place' || L.kind === 'mock'); }
  function start(opts) {
    var ids = opts.ids || (opts.unit ? pickForUnit(opts.unit) : []);
    if (!ids.length) return;
    G.loadExtras();
    L = {
      kind: opts.kind || 'unit',
      unit: opts.unit || null,
      stage: opts.unit ? stageOf(opts.unit) : 0,
      level: opts.level || null,
      queue: ids.map(function (id) { return { id: id, tries: 0 }; }),
      total: opts.total || ids.length,
      queueIds: ids.slice(),
      solved: 0,
      firstOK: 0,
      wrongIds: {},
      attempted: {},
      t0: Date.now(),
      cur: null,
      answered: false,
      closing: false,
      hearts: opts.hearts || 0,   // chapter test: every mistake costs a heart, no hearts left = not passed
      limit: opts.minutes ? opts.minutes * 60000 : 0   // timed (TestDaF mock test): ends when the time is up
    };
    L.tr = pickTranslations(L.kind, L.stage, ids);
    root.classList.toggle('hard', hardMode());
    root.hidden = false;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('in-lesson');
    document.documentElement.classList.add('in-lesson');   // no rubber band of the page behind (css/app.css)
    history.pushState({ lesson: 1 }, '');
    render();
    fitViewport();
    next();
    if (L.limit) startTimer();
  }

  function heartsLeft() { return Math.max(0, L.hearts - Object.keys(L.wrongIds).length); }
  function outOfHearts() { return L.hearts > 0 && !heartsLeft(); }

  // ---------- time limit ----------
  var timerId = 0;
  function startTimer() {
    clearInterval(timerId);
    tick();
    timerId = setInterval(tick, 1000);
  }
  function tick() {
    if (!L || L.finished) { clearInterval(timerId); return; }
    var left = Math.max(0, L.t0 + L.limit - Date.now()), el = root.querySelector('.timer');
    if (el) {
      var m = Math.floor(left / 60000), sec = Math.floor(left / 1000) % 60;
      el.textContent = m + ':' + (sec < 10 ? '0' : '') + sec;
      el.classList.toggle('low', left < 120000);
    }
    if (left > 0) return;
    // time is up: what was not answered counts as wrong (not recorded as a mistake: it was never tried)
    clearInterval(timerId);
    L.timeUp = true;
    L.queue = [];
    G.ui.closeSheets();
    finish();
  }

  // keep the lesson exactly inside the visible area while the on-screen keyboard is open.
  // One update per frame and no layout switches, so the screen follows the keyboard instead of jumping.
  var fitRaf = 0, lastH = 0, lastTop = 0, tallest = 0, tallestW = 0;
  function fitViewport() {
    if (fitRaf) return;
    fitRaf = requestAnimationFrame(function () { fitRaf = 0; fitNow(); });
  }
  function fitNow() {
    var vv = window.visualViewport;
    if (!vv || root.hidden) return;
    // newer iOS shrinks the whole page for the keyboard (then nothing is obscured), older iOS only the
    // visual viewport. So "keyboard open" = a text field has focus on a touch device; the explicit
    // height is only needed when part of the page is really hidden behind the keyboard.
    var obscured = window.innerHeight - vv.height > 120;
    var a = document.activeElement;
    // Writing with the Apple Pencil (Scribble) focuses the field but opens no keyboard: keep the normal layout
    // then, unless the page really got shorter (a keyboard came up after all).
    if (vv.height > tallest || Math.abs(window.innerWidth - tallestW) > 40) { tallest = vv.height; tallestW = window.innerWidth; }
    var shrunk = tallest - vv.height > 120;
    var kb = obscured || (touchUI.matches && root.contains(a) && isField(a) && (!penUI() || shrunk));
    var h = obscured ? Math.round(vv.height) : 0, top = obscured ? Math.round(vv.offsetTop) : 0;
    if (Math.abs(h - lastH) > 2) { root.style.height = h ? h + 'px' : ''; lastH = h; }
    if (top !== lastTop) { root.style.top = top ? top + 'px' : ''; lastTop = top; }
    root.classList.toggle('kb', kb);
    if (obscured) {
      // close any gap between the lesson's bottom edge and the keyboard (iOS can report them inconsistently)
      var gap = Math.round(vv.offsetTop + vv.height - root.getBoundingClientRect().bottom);
      if (Math.abs(gap) > 2) { lastH = Math.max(200, lastH + gap); root.style.height = lastH + 'px'; }
    }
    if (kb) keepFocusVisible();
  }
  // if the focused field ended up under the keyboard, move the lesson body (not the page) just enough
  function keepFocusVisible() {
    var a = document.activeElement, body = root.querySelector('.lesson-body');
    if (!a || !body || !body.contains(a) || !/INPUT|TEXTAREA/.test(a.tagName)) return;
    var r = a.getBoundingClientRect(), b = body.getBoundingClientRect();
    if (r.bottom > b.bottom - 8) body.scrollTop += r.bottom - b.bottom + 16;
    else if (r.top < b.top + 8) body.scrollTop -= b.top - r.top + 16;
  }
  var touchUI = window.matchMedia('(hover: none) and (pointer: coarse)');
  // html.pen: the last touch came from the Apple Pencil (bigger gaps to write into, no keyboard layout).
  // Scribble may swallow pointer events of the writing itself, so the class stays until a finger touches.
  function penUI() { return document.documentElement.classList.contains('pen'); }
  function notePointer(pen) {
    if (pen === penUI()) return;
    document.documentElement.classList.toggle('pen', pen);
    if (!root.hidden) fitViewport();
  }
  document.addEventListener('pointerdown', function (e) { if (e.pointerType === 'pen') notePointer(true); else if (e.pointerType === 'touch') notePointer(false); }, true);
  document.addEventListener('touchstart', function (e) { var t = e.touches && e.touches[0]; if (t && t.touchType) notePointer(t.touchType === 'stylus'); }, { capture: true, passive: true });
  function isField(el) { return el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && /^(text|search)?$/.test(el.type || ''))); }
  root.addEventListener('focusin', function (e) { if (isField(e.target)) fitNow(); });
  // tapping the ä/ö/ü keys keeps the focus; only a real blur closes the keyboard
  root.addEventListener('focusout', function () { setTimeout(fitNow, 60); });

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', fitViewport);
    window.visualViewport.addEventListener('scroll', fitViewport);
  }

  function render() {
    root.innerHTML =
      '<div class="lesson-top">' +
        '<button class="icon-btn" data-act="quit" aria-label="' + tr('Lektion beenden') + '">' + ICON.close + '</button>' +
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="' + tr('Fortschritt') + '"><i style="width:0"></i></div>' +
        (L.limit ? '<div class="timer" role="timer" aria-label="' + tr('Restzeit') + '"></div>' : '') +
        (L.hearts ? G.heartsHTML(L.hearts, L.hearts) : '') +
        '<div class="count" aria-hidden="true"></div>' +
        (testLike() || L.kind === 'cards' ? '' : '<button class="icon-btn" data-act="tip" aria-label="' + tr('Grammatik') + '">' + ICON.book + '</button>') +
      '</div>' +
      '<div class="lesson-body"><div class="q-wrap"></div></div>' +
      '<div class="lesson-foot"><div class="foot-in"></div></div>';
    root.querySelector('[data-act="quit"]').onclick = askQuit;
    var tb = root.querySelector('[data-act="tip"]');
    if (tb) tb.onclick = showTip;
  }

  function showTip() {
    if (!L || !L.cur || L.finished) return;
    var u = info(L.cur.id).unit;
    var s = G.ui.sheet(
      '<div class="sheet-head"><div><span class="tag' + G.lvc(u.level) + '">' + u.ch + '</span>' +
      '<h2 style="margin-top:8px" lang="de">' + esc(u.title) + '</h2></div>' +
      '<button class="icon-btn" data-close aria-label="' + tr('Schließen') + '">' + ICON.close + '</button></div>' +
      '<div class="tip">' + u.tip + '</div>', { wide: true });
    G.ui.wireSpeak(s.el);
  }

  function setProgress() {
    var p = L.total ? L.solved / L.total : 0;
    var bar = root.querySelector('.progress');
    bar.firstChild.style.width = Math.max(0, p * 100) + '%';
    bar.setAttribute('aria-valuenow', Math.round(p * 100));
    bar.setAttribute('aria-valuetext', L.solved + '/' + L.total);
    root.querySelector('.count').textContent = L.solved + '/' + L.total;
    if (L.hearts) {
      var left = heartsLeft(), row = root.querySelector('.lesson-top .hearts');
      row.setAttribute('aria-label', tr('{n} von {m} Herzen', { n: left, m: L.hearts }));
      row.classList.toggle('last', left === 1);
      row.querySelectorAll('.heart').forEach(function (h, i) { h.classList.toggle('lost', i >= left); });
    }
  }

  function next() {
    G.sound.stop();
    // the test ends here, not in answer(): the learner first sees the solution, and "I was right" gives the heart back
    if (outOfHearts()) return finish();
    // adaptive placement test: the next question depends on the answers so far (app.js)
    if (L.kind === 'place' && G.placeNext && !L.queue.length && !L.finished) {
      var pn = G.placeNext(L.queueIds, L.wrongIds);
      if (pn) { L.queue.push({ id: pn.id, tries: 0 }); L.queueIds.push(pn.id); L.total = pn.total; }
      else L.total = L.solved;
    }
    setProgress();
    var e = L.queue.shift();
    if (!e) return finish();
    L.cur = e;
    L.answered = false;
    var info = infoOf(e.id);
    L.view = makeView(info.ex, info.unit, e);
    var body = root.querySelector('.lesson-body');
    body.innerHTML = '';
    body.appendChild(L.view.el);
    body.scrollTop = 0;
    var qs = L.view.el.querySelector('.q-skip'), qt = L.view.el.querySelector('.q-title');
    if (qs) {
      // floats beside the title's first line; the question area is a flex column, so both go into a plain block
      if (qt) {
        var qh = document.createElement('div');
        qh.className = 'q-head';
        qt.parentNode.insertBefore(qh, qt);
        qh.appendChild(qs); qh.appendChild(qt);
      }
      qs.addEventListener('mousedown', function (e) { e.preventDefault(); });
      qs.onclick = function () { if (!L.answered) skip(); };
    }
    footIdle();
    if (L.view.focus) setTimeout(L.view.focus, 60);
  }

  // the root's colour behind the result panel (css/app.css html[data-result])
  function setResult(kind) {
    if (kind) document.documentElement.setAttribute('data-result', kind);
    else document.documentElement.removeAttribute('data-result');
  }

  function footIdle() {
    var foot = root.querySelector('.lesson-foot');
    foot.className = 'lesson-foot';
    setResult(null);
    L.partial = null;
    var auto = L.view.auto;
    var oldKeys = foot.querySelector('.foot-keys'); if (oldKeys) oldKeys.remove();
    if (L.view.insert) {
      var bar = document.createElement('div');
      bar.className = 'foot-keys';
      bar.setAttribute('aria-label', tr('Sonderzeichen'));
      bar.innerHTML = UMLAUTS.map(function (c) { return '<button type="button" tabindex="-1" data-k="' + c + '">' + c + '</button>'; }).join('');
      bar.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('mousedown', function (e) { e.preventDefault(); });
        b.addEventListener('touchstart', function (e) { e.preventDefault(); L.view.insert(b.dataset.k); }, { passive: false });
        b.onclick = function () { L.view.insert(b.dataset.k); };
      });
      foot.insertBefore(bar, foot.firstChild);
    }
    foot.querySelector('.foot-in').innerHTML =
      '<button class="btn ghost skip" data-act="skip">' + skipLabel(info(L.cur.id).ex) + '</button>' +
      (auto ? '' : '<button class="btn ok" data-act="check" disabled>' + tr('Prüfen') + '</button>');
    foot.querySelector('[data-act="skip"]').onclick = skip;
    var chk = foot.querySelector('[data-act="check"]');
    if (chk) chk.onclick = check;
    updateCheck();
  }

  // skipping a dictation ("can't listen now") swaps it for another exercise instead of counting it wrong
  function skipLabel(ex) { return tr(ex.t === 'd' ? 'Jetzt nicht hören' : 'Überspringen'); }
  function skip() {
    if (L.answered) return;
    if (info(L.cur.id).ex.t === 'd') skipDictation();
    else answer(false, true);
  }

  function updateCheck() {
    var chk = root.querySelector('[data-act="check"]');
    if (chk) chk.disabled = !L.view.ready();
  }

  function check() {
    if (L.answered || !L.view.ready()) return;
    var r = L.view.grade();
    L.partial = r.partial ? r : null;
    L.graded = r;
    answer(r.ok, false, r.note);
  }

  function answer(ok, skipped, note) {
    if (L.answered) return;
    L.answered = true;
    var qs = root.querySelector('.q-skip'); if (qs) qs.hidden = true;
    // phones: close the keyboard so the result panel gets the whole bottom of the screen
    if (touchUI.matches && isField(document.activeElement)) document.activeElement.blur();
    var e = L.cur, info = infoOf(e.id), ex = info.ex;
    var first = !L.attempted[e.id];
    L.attempted[e.id] = true;
    e.tries++;
    if (skipped) ok = false;
    L.skipped = !!skipped;
    L.view.reveal(ok);

    var isMatch = ex.t === 'm';
    L.snap = { id: e.id, first: first, before: first ? JSON.stringify(S.item(e.id) || null) : null };
    if (first) S.markItem(e.id, ok);
    // file the mistake under a grammar category (stats page: "common mistakes")
    if (first && !ok && !skipped && G.errors && S.item(e.id)) {
      var cat = G.errors.classify(ex, info.unit, L.graded, L.view);
      if (cat) S.item(e.id).ec = cat; else delete S.item(e.id).ec;
    }
    L.graded = null;

    if (ok) {
      L.solved++;
      if (first) L.firstOK++;
      G.sound.ok();
    } else {
      L.wrongIds[e.id] = true;
      if (isMatch || testLike()) L.solved++;
      else L.queue.push(e);
      G.sound.bad();
    }
    S.save();
    setProgress();
    showFeedback(ok, ex, note, isMatch && !ok);
  }

  // the learner's translation was a valid alternative: count it as correct
  function forgive(ex) {
    var sn = L.snap, e = L.cur;
    if (!sn || sn.id !== e.id) return;
    if (sn.first) { S.restoreItem(e.id, sn.before); S.markItem(e.id, true); L.firstOK++; }
    delete L.wrongIds[e.id];
    L.queue = L.queue.filter(function (q) { return q !== e; });
    // in a test a wrong answer was already counted as done (it is not repeated)
    if (!testLike()) L.solved++;
    S.save();
    setProgress();
    L.view.reveal(true);
    var ta = root.querySelector('.tr-input'); if (ta) ta.classList.remove('bad');
    G.sound.ok();
    showFeedback(true, ex, null, false);
  }

  var PRAISE = ['Richtig!', 'Super!', 'Genau!', 'Sehr gut!', 'Klasse!', 'Perfekt!'];

  function showFeedback(ok, ex, note, softWrong) {
    var foot = root.querySelector('.lesson-foot');
    var fk = foot.querySelector('.foot-keys'); if (fk) fk.remove();
    var part = !ok && L.partial;
    foot.className = 'lesson-foot ' + (ok ? 'ok' : part ? 'part' : 'bad');
    setResult(ok ? 'ok' : part ? 'part' : 'bad');
    var full = fullSentence(ex);
    var speak = full && S.state.settings.tts && G.sound.canSpeak()
      ? '<button class="say" data-act="say" aria-label="' + tr('Vorlesen') + '">' + ICON.speak + '</button>' : '';
    var head = tr(ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : part ? 'Teilweise richtig' : (softWrong ? 'Fast!' : 'Richtige Lösung:'));
    if (part) { var pta = root.querySelector('.tr-input'); if (pta) { pta.classList.remove('bad'); pta.classList.add('part'); } }
    var ovr = !ok && !softWrong && !L.skipped && L.view.override && !(L.partial && L.partial.strict) ? '<button class="ovr" data-act="ovr">' + tr('Ich hatte recht') + '</button>' : '';
    var ans = '';
    if (!ok && !softWrong && ex.t === 'm') { head = tr('Fast!'); ans = briefOf(ex) ? '<p class="exp brief">' + briefOf(ex) + '</p>' : ''; }
    else if (!ok && !softWrong) ans = '<p class="ans"><span>' + answerHTML(ex) + '</span>' + speak + '</p>';
    // correct: no need to repeat the sentence (it is in the explanation sheet) — just the short reason
    else if (ok && briefOf(ex) && !note) ans = '<p class="exp brief">' + briefOf(ex) + '</p>';
    var words = G.vocab ? G.vocab.of(L.cur.id) : [];
    if (words.length) S.markWords(words.map(function (w) { return w.id; }));
    // like Duolingo: the panel stays short (result + solution); the full explanation opens on demand
    var more = explainHTML(ex, words, full);
    var whyBtn = more ? '<button class="why-btn" data-act="why">' + ICON_BOOK + '<span>' + tr('Erklärung') + '</span></button>' : '';
    var html =
      '<div class="fb" role="status">' +
        '<div class="fb-icon">' + (ok ? ICON.ok : ICON.bad) + '</div>' +
        '<div class="fb-text">' +
          '<div class="fb-head"><h3>' + head + '</h3>' + ovr + whyBtn + '</div>' +
          (part ? '<p class="mine">' + L.partial.diff + '</p><p class="exp sol">' + tr('Richtige Lösung:') + '</p>' : '') + ans +
          (note ? '<p class="exp">' + esc(note) + '</p>' : '') +
        '</div>' +
      '</div>' +
      '<button class="btn ' + (ok ? 'ok' : 'bad') + '" data-act="next">' + tr(outOfHearts() ? 'Zum Ergebnis' : 'Weiter') + '</button>';
    foot.querySelector('.foot-in').innerHTML = html;
    var nb = foot.querySelector('[data-act="next"]');
    nb.onclick = next;
    var sb = foot.querySelector('[data-act="say"]');
    if (sb) sb.onclick = function () { G.sound.speak(full); };
    var ob = foot.querySelector('[data-act="ovr"]');
    if (ob) ob.onclick = function () { forgive(ex); };
    var wb = foot.querySelector('[data-act="why"]');
    if (wb) wb.onclick = function () {
      var sh = G.ui.sheet(more);
      sh.el.querySelectorAll('.wchip').forEach(function (c) { c.onclick = function () { G.sound.speak(c.dataset.w); }; });
      var s2 = sh.el.querySelector('[data-act="say"]');
      if (s2) s2.onclick = function () { G.sound.speak(full); };
    };
    // keyboard users continue with Enter; on touch screens a focused button only shows a stray focus ring
    if (!touchUI.matches) setTimeout(function () { nb.focus({ preventScroll: true }); }, 30);
    if (S.state.settings.tts && S.state.settings.autoSpeak && full) G.sound.speak(full);
  }

  var ICON_BOOK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 5.8C6.2 4.4 9.3 4.4 12 6v13.5c-2.7-1.6-5.8-1.6-8.5-.2zM20.5 5.8C17.8 4.4 14.7 4.4 12 6v13.5c2.7-1.6 5.8-1.6 8.5-.2z"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6 10.6 12 5 6.4z"/></svg>';

  // short line for the result panel / detailed note for the explanation sheet
  function matchNote(ex) { return ex.t === 'm' && G.MATCH_NOTES && G.MATCH_NOTES[(ex.p || '') + '|' + ex.pairs[0][0]]; }
  function briefOf(ex) { var m = matchNote(ex); return ex.e || (m ? m[0] : ''); }
  function detailOf(ex) { var m = matchNote(ex); return (m ? m[1] : '') || ex.e || ''; }

  // explanation sheet: grammar note, Chinese meaning, why each wrong option is wrong, words
  function explainHTML(ex, words, full) {
    var why = whyList(ex), detail = detailOf(ex);
    // the sentence's meaning (not for translation/word-order items: their prompt already is the Chinese)
    var zh = ex.t === 'o' ? '' : (ex.zh || (G.SENT_ZH && full && G.SENT_ZH[full]) || '');
    var pairs = ex.t === 'm' ? '<div class="pairs">' + ex.pairs.map(function (p) {
      return '<div><b lang="de">' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></div>';
    }).join('') + '</div>' : '';
    var vocab = words.length ? '<div class="vocab">' + words.map(function (w) {
      return '<button class="wchip" data-w="' + esc(w.de) + '"><b lang="de">' + esc(w.de) + '</b><span>' + esc(w.zh) + '</span></button>';
    }).join('') + '</div>' : '';
    if (!detail && !why && !vocab && !pairs && !zh) return '';
    var speak = full && S.state.settings.tts && G.sound.canSpeak()
      ? '<button class="say" data-act="say" aria-label="' + tr('Vorlesen') + '">' + ICON.speak + '</button>' : '';
    return '<div class="sheet-head"><h2>' + tr('Erklärung') + '</h2><button class="icon-btn" data-close aria-label="' + tr('Schließen') + '">' + ICON_X + '</button></div>' +
      '<div class="explain">' +
        (full ? '<p class="ex-sent" lang="de">' + esc(full) + speak + '</p>' : '') +
        (zh ? '<p class="tr">' + esc(zh) + '</p>' : '') +
        (detail ? '<p class="exp">' + detail + '</p>' : '') + pairs +
        (why ? '<h3>' + tr('Andere Optionen') + '</h3>' + why : '') +
        (vocab ? '<h3>' + tr('Wörter') + '</h3>' + vocab : '') +
      '</div>';
  }

  // why each wrong option is wrong (js/data/why.js, keyed by "question|correct answer"); the picked one first
  function whyList(ex) {
    var w = ex.t === 'c' && G.WHY && G.WHY[ex.q + '|' + ex.o[0]];
    if (!w) return '';
    var picked = L.view.picked && L.view.picked(), items = [];
    ex.o.slice(1).forEach(function (o, i) {
      if (!w[i]) return;
      var li = '<li' + (o === picked ? ' class="picked"' : '') + '><b lang="de">' + esc(o) + '</b><span>' + esc(w[i]) + '</span></li>';
      if (o === picked) items.unshift(li); else items.push(li);
    });
    return '<ul class="why">' + items.join('') + '</ul>';
  }

  function answerText(ex) {
    if (ex.t === 'c') return ex.q && ex.q.indexOf('___') >= 0 ? fillGaps(ex.q, ex.o[0]) : ex.o[0];
    if (ex.t === 'i' || ex.t === 'p') return fillGaps(ex.q, arr(ex.a)[0]);
    if (ex.t === 'o' || ex.t === 'd' || ex.t === 'u') return ex.a;
    if (ex.t === 'f') return fixedSentence(ex, arr(ex.a)[0]);
    if (ex.t === 'm') return ex.pairs.map(function (p) { return p[0] + ' – ' + p[1]; }).join(' · ');
    if (ex.t === 'w') return ex.pl ? ex.de + ', die ' + ex.pl[0] : ex.de;
    return '';
  }
  // the same text as HTML, with the filled-in or corrected words marked
  var HL_A = '\u0001', HL_B = '\u0002';
  function answerHTML(ex) {
    var s;
    if (ex.t === 'c' && ex.q && ex.q.indexOf('___') >= 0) s = fillGaps(ex.q, ex.o[0], true);
    else if (ex.t === 'i' || ex.t === 'p') s = fillGaps(ex.q, arr(ex.a)[0], true);
    else if (ex.t === 'f') s = fixedSentence(ex, HL_A + arr(ex.a)[0] + HL_B);
    else return esc(answerText(ex));
    return esc(s).split(HL_A).join('<b class="hl">').split(HL_B).join('</b>');
  }
  // find the error: the sentence with the wrong word replaced (punctuation around it kept)
  var EDGE = /^([„“"(]*)(.*?)([.,!?;:“”")]*)$/;
  function fixedSentence(ex, word) {
    var w = ex.q.split(' '), m = EDGE.exec(w[ex.bad]);
    w[ex.bad] = m[1] + word + m[3];
    return w.join(' ');
  }
  function fullSentence(ex) {
    if (ex.t === 'm') return '';
    if (ex.say) return ex.say;
    return answerText(ex);
  }
  function fillGaps(q, ans, mark) {
    var parts = String(ans).split(' / ');
    var i = 0;
    return q.replace(/___/g, function () { var p = parts[Math.min(i, parts.length - 1)]; i++; return mark ? HL_A + p + HL_B : p; })
      .replace(/\s+([,.!?])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  }
  G.fillGaps = fillGaps;

  // ---------- views ----------
  // labels above the question: unit (or chapter test), and the text genre when the prompt names one
  // "Zeitungsmeldung: Was passt?" → a genre label + the plain instruction; "Konnektor: Ergänze." → just the instruction (the unit label says it)
  function promptParts(p) {
    var m = /^(.+): (Was passt\?|Ergänze\.)$/.exec(p || '');
    return m ? { genre: G.i18n.genre(m[1]), plain: true } : null;
  }
  function kindLabel(ex, unit) {
    var name = L && L.kind === 'test' ? tr('{lv} · Test', { lv: L.level }) : L && L.kind === 'place' ? tr('Einstufungstest') + ' · ' + unit.ch : L && L.kind === 'mock' ? tr('TestDaF-Probe') : unit.title;
    var pp = promptParts(ex.p);
    return '<div class="q-kind">' +
      '<span class="tag tg-u' + G.lvc(unit.level) + '">' + esc(name) + '</span>' +
      (pp && pp.genre ? '<span class="tag tg-g">' + esc(pp.genre) + '</span>' : '') +
      '</div><button type="button" class="q-skip">' + skipLabel(ex) + '</button>';
  }
  // a specific prompt is the title; "Genre: Was passt?" and "Topic: Ergänze." fall back to the plain instruction
  function titleFor(ex, unit) {
    var p = ex.p || (unit && unit.cPrompt && ex.t === 'c' ? unit.cPrompt : '');
    // "<sentence> – Was bedeutet das?": the sentence is shown below, the title keeps the question
    if (p && ex.q && p.indexOf(ex.q) === 0) p = p.slice(ex.q.length).replace(/^\s*–\s*/, '') || p;
    if (p && !promptParts(p)) return tr(p);
    return tr({ c: 'Wähle die richtige Antwort.', i: 'Ergänze die Lücke.', o: 'Bilde den Satz.', m: 'Finde die Paare.', d: 'Schreib, was du hörst.', w: 'Wie heißt das auf Deutsch?', f: 'Finde den Fehler und verbessere ihn.', p: 'Ergänze den Text.' }[ex.t]);
  }
  function headHTML(ex, unit, title, zh) {
    return kindLabel(ex, unit) + '<h2 class="q-title">' + esc(title) + (zh ? '<br><span class="zh">' + esc(zh) + '</span>' : '') + '</h2>';
  }

  function sentenceHTML(q, gapFn) {
    var parts = q.split('___');
    var html = '';
    for (var i = 0; i < parts.length; i++) {
      html += esc(parts[i]);
      if (i < parts.length - 1) html += gapFn(i);
    }
    return html;
  }

  function makeView(ex, unit, entry) {
    var wrap = document.createElement('div');
    wrap.className = 'q-wrap';
    var head = headHTML(ex, unit, titleFor(ex, unit), ex.t === 'o' ? ex.zh : '');
    if (ex.t === 'c') return viewChoice(wrap, head, ex);
    if (ex.t === 'i') return viewInput(wrap, head, ex);
    if (ex.t === 'f') return viewFix(wrap, head, ex);
    if (ex.t === 'p') return viewText(wrap, head, ex);
    if (ex.t === 'o' && translateMode(entry.id)) {
      head = headHTML(ex, unit, tr('Übersetze ins Deutsche.'), ex.zh);
      return viewTranslate(wrap, head, ex);
    }
    if (ex.t === 'o') return viewOrder(wrap, head, ex);
    if (ex.t === 'm') return viewMatch(wrap, head, ex);
    if (ex.t === 'd') return viewDictation(wrap, head, ex);
    if (ex.t === 'u') return viewRewrite(wrap, headHTML(ex, unit, taskTitle(ex.p), ''), ex);
    if (ex.t === 'w') return viewCard(wrap, headHTML(ex, unit, titleFor(ex, unit), ''), ex);
    throw new Error('unknown exercise type ' + ex.t);
  }

  // advanced mode (settings): more typing — every eligible sentence is translated, more dictation
  function hardMode() { return !!S.state.settings.hard; }

  // which sentence-building items are typed as a translation; the rest stay tiles.
  // Unit lessons from the third on: one per lesson, preferably a sentence already built correctly.
  // Reviews and practice: up to two, only sentences built correctly at least twice. Tests: none.
  // Advanced mode: all of them (unit lessons from the third on; elsewhere those built correctly twice),
  // except A1/A2 sentences: they keep the normal rule (at most one typed per lesson).
  function pickTranslations(kind, stage, ids) {
    var out = {};
    if (kind === 'test' || kind === 'place' || kind === 'unit' && stage < 2) return out;
    var os = ids.filter(function (id) { return info(id).ex.t === 'o'; });
    var need = kind === 'unit' ? 1 : 2;
    if (hardMode()) {
      var isA = function (id) { return /^A/.test(info(id).unit.level); };
      os.filter(function (id) { return !isA(id); }).forEach(function (id) { var it = S.item(id); if (kind === 'unit' || it && it.c >= need) out[id] = true; });
      os = os.filter(isA);
      if (!os.length) return out;
      var aCand = os.filter(function (id) { var it = S.item(id); return it && it.c >= need; });
      if (!aCand.length && kind === 'unit') aCand = os;
      shuffle(aCand).slice(0, 1).forEach(function (id) { out[id] = true; });
      return out;
    }
    var cand = os.filter(function (id) { var it = S.item(id); return it && it.c >= need; });
    if (!cand.length && kind === 'unit') cand = os;
    var nA = 0;
    shuffle(cand).filter(function (id) { return !/^A/.test(info(id).unit.level) || nA++ < 1; })
      .slice(0, kind === 'unit' ? 1 : 2).forEach(function (id) { out[id] = true; });
    return out;
  }
  function translateMode(id) { return !!L.tr[id]; }
  function normSentence(s) {
    return translit(String(s).toLowerCase().replace(/[„“”"'’.,!?;:()\u2013-]/g, ' ').replace(/\s+/g, ' ').trim());
  }

  // ---------- translation grading: exact / typo / partial ----------
  var DETERMINERS = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|kein|keine|keinen|keinem|keiner|keines|(mein|dein|sein|ihr|unser|euer|eur|ihr)(e|en|em|er|es)?|dies(e|en|em|er|es))$/;
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
      {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    return d[m][n];
  }
  // zum = zu dem, im = in dem … : both spellings count as the same words
  var CONTRACT = { zum: 'zu dem', zur: 'zu der', im: 'in dem', ins: 'in das', am: 'an dem', ans: 'an das', beim: 'bei dem', vom: 'von dem', aufs: 'auf das', uebers: 'ueber das', fuers: 'fuer das', durchs: 'durch das', unterm: 'unter dem' };
  function toks(s) {
    return normSentence(s).split(' ').filter(Boolean).map(function (w) { return CONTRACT[w] || w; }).join(' ').split(' ');
  }
  // words that never stand in front of the verb alone, or that belong to the word after them
  var NO_FRONT = /^(nicht|sich|mich|dich|uns|euch|es|ja|doch|mal|halt|eben|wohl|sehr|ziemlich|fast|kaum|nur|zu|dass|weil|wenn|ob|obwohl|damit|sodass|und|oder|aber|sondern|denn|als|wie|noch|weder|sowohl|so|mehr)$/;
  var CLAUSE = /^(dass|weil|wenn|ob|obwohl|damit|sodass|nachdem|bevor|waehrend|und|oder|aber|sondern|denn|um)$/;
  // lower-case words that open a time or place phrase without an article ("jeden Tag", "letzte Woche", "drei Jahre")
  var OPENS = /^(jede[nrsm]?|alle[nrsm]?|viele[nr]?|letzte[nrsm]?|naechste[nrsm]?|vorige[nrsm]?|diese[nrsm]?|zwei|drei|vier|fuenf|sechs|sieben|acht|neun|zehn|am|im)$/;
  // the nouns of the model answer (capitals inside the sentence), as normalised words
  function nounsOf(src) {
    var out = {};
    String(src).trim().split(/\s+/).forEach(function (w, i) {
      w = bare(w);
      if (i && /^[A-ZÄÖÜ]/.test(w) && !/^(Sie|Ihnen|Ihr(e|en|em|er|es)?)$/.test(w)) out[normSentence(w)] = true;
    });
    return out;
  }
  // number of words of the phrase that starts at i: preposition + article + adjectives + noun belong together
  // (0: no complete phrase starts here)
  function phraseLen(a, i, nouns) {
    var j = PREP.test(a[i]) ? i + 1 : i;
    if (j >= a.length) return 0;
    var open = DETERMINERS.test(a[j]) || OPENS.test(a[j]);
    if (!open && j === i) return 1;
    for (var k = j; k < a.length && k < j + 5; k++) {
      if (nouns[a[k]]) return k - i + 1;
      if (k > j && (PREP.test(a[k]) || DETERMINERS.test(a[k]) || AUX.test(a[k]))) break;
    }
    // no noun: "mit ihm", "von hier", "das"
    return !open || a[j] === 'das' ? j - i + 1 : 0;
  }
  var GENITIVE = /^(des|der|(mein|dein|sein|ihr|unser|eur)(es|er))$/;
  // one complete phrase, which may be followed by more information about it ("das Buch von meinem Bruder", "heute Abend")
  // loose: at the start of the model answer, where any single word is a phrase ("Zusammenfassend …")
  function isPhrase(a, i, n, nouns, loose) {
    if (n < 1 || NO_FRONT.test(a[i])) return false;
    var last = a[i + n - 1], after = a[i + n] || '';
    if (n === 1 && !loose && !nouns[last] && !ADV.test(last) && !PRON.test(last) && !/^(das|dies|mir|dir|ihm|ihn|ihnen)$/.test(last)) return false;
    // the word after must not belong to it: "die Entwicklung | der Zahl", "immer | mehr", "zwischen 2010 | und 2020"
    if (/^(und|oder|mehr)$/.test(after) || nouns[last] && (GENITIVE.test(after) || /er$/.test(after) && nouns[a[i + n + 1]])) return false;
    if (i > 0) {
      var before = a[i - 1];
      // the word before must not belong to it: "mit | meinem Freund", "immer mehr | Menschen", "die Zahl | der Studierenden"
      if (PREP.test(before) || DETERMINERS.test(before) || OPENS.test(before) || /^(sehr|ziemlich|so|zu|noch|weder|sowohl)$/.test(before)) return false;
      if (nouns[a[i]] && !nouns[before] && !PRON.test(before) && !ADV.test(before) && !NO_FRONT.test(before)) return false;
      if (nouns[before] && GENITIVE.test(a[i])) return false;
    }
    var p = phraseLen(a, i, nouns), end = i + n;
    if (!p || i + p > end) return false;
    for (var q = i + p; q < end;) {
      // only a preposition phrase, a genitive, or the time of day may follow
      var day = /^(abend|morgen|mittag|nachmittag|frueh)$/.test(a[q]);
      if (!day && !(nouns[a[q - 1]] && (PREP.test(a[q]) || GENITIVE.test(a[q])))) return false;
      p = phraseLen(a, q, nouns);
      if (!p || q + p > end) return false;
      q += p;
    }
    return true;
  }
  // German allows another constituent in front as long as the verb stays second:
  // "Ich habe gestern … gesehen" → "Gestern habe ich … gesehen". Build those inversions from a reference.
  // Only a whole phrase may move: not "Meinem Freund habe ich mit gesprochen", not "Nicht habe ich …".
  // head: number of words of the main clause at the start (up to the first comma); only they are reordered.
  function inversions(a, nouns, head, loose) {
    var out = [];
    if (CLAUSE.test(a[0]) || AUX.test(a[0])) return out;   // a subordinate clause or a question comes first
    for (var k = 1; k <= 5 && k < head - 1; k++) {
      var V = a[k];
      if (nouns[V] || PREP.test(V) || DETERMINERS.test(V) || ADV.test(V) || NO_FRONT.test(V) || PRON.test(V) || NOT_VERB.test(V)) continue;
      if (PRON.test(a[0]) ? k > 1 : !isPhrase(a, 0, k, nouns, loose)) continue;
      if (!AUX.test(V) && AUX.test(a[k + 1] || '')) continue;   // "Fahrrad fahren ist …": the verb comes later
      var S = a.slice(0, k), rest = a.slice(k + 1, head), tail = a.slice(head);
      for (var i = 0; i < rest.length - 1; i++) {
        if (CLAUSE.test(rest[i])) break;   // the words of a subordinate clause stay in it
        for (var n = 1; n <= 6 && i + n <= rest.length - 1; n++) {
          if (!isPhrase(rest, i, n, nouns)) continue;
          out.push(rest.slice(i, i + n).concat([V], S, rest.slice(0, i), rest.slice(i + n), tail).join(' '));
        }
      }
      break;   // the first possible verb is the verb
    }
    return out;
  }
  var NOT_VERB = /^(mehr|zufolge|viele?|wenige?|abend|morgen)$/;
  var PRON = /^(ich|du|er|sie|es|wir|ihr|man)$/;
  // adverbs that may stand in different places of the middle field ("ich habe gestern meinen Freund …" = "… meinen Freund gestern …")
  var ADV = /^(gestern|heute|morgen|vorgestern|uebermorgen|jetzt|nun|bald|spaeter|frueher|damals|immer|oft|manchmal|selten|nie|niemals|schon|bereits|noch|auch|nicht|sehr|gern|gerne|lieber|leider|endlich|sofort|gleich|wieder|zusammen|vielleicht|wahrscheinlich|sicher|bestimmt|natuerlich|eigentlich|wirklich|ziemlich|fast|kaum|nur|erst|dort|hier|da|abends|morgens|mittags|nachts|jeden|letzte|letzten|naechste|naechsten|zuerst|dann|danach|trotzdem|deshalb|deswegen|also|ausserdem|dabei|darum|allerdings|jedoch|wohl|doch|ja|mal|halt|eben)$/;
  var PREP = /^(in|an|auf|mit|zu|von|bei|nach|aus|fuer|ueber|unter|vor|hinter|neben|zwischen|durch|gegen|ohne|um|seit|wegen|trotz|waehrend|statt|bis|infolge|dank|angesichts|aufgrund|innerhalb|hinsichtlich)$/;
  // position of the finite verb: an auxiliary/modal among the first words, else after a one-word
  // subject (or after article + noun)
  function verbPos(a) {
    for (var k = 1; k <= 3 && k < a.length; k++) if (AUX.test(a[k])) return k;
    return DETERMINERS.test(a[0]) ? 2 : 1;
  }
  // … but these stand where their meaning puts them: nicht, degree words, particles, connecting adverbs; "jeden" with its noun
  var FIXED = /^(nicht|sehr|ziemlich|fast|kaum|nur|noch|erst|auch|jeden|letzte|letzten|naechste|naechsten|trotzdem|deshalb|deswegen|darum|also|ausserdem|dabei|allerdings|jedoch|doch|ja|mal|halt|eben|wohl)$/;
  function adverbMoves(a, nouns, head) {
    var out = [], v = AUX.test(a[0]) ? 0 : verbPos(a);
    if (CLAUSE.test(a[0])) return out;
    for (var i = v + 1; i < head - 1; i++) {
      if (CLAUSE.test(a[i])) break;
      if (!ADV.test(a[i]) || FIXED.test(a[i])) continue;
      var b = a.slice(0, i).concat(a.slice(i + 1));
      for (var j = v + 1; j < head - 1; j++) {
        // never between an article / preposition / adjective and what follows it ("meinen gestern Freund"),
        // between the verb and a pronoun ("kannte damals ich"), after nicht or before a particle
        if (j === i || PRON.test(b[j]) || NO_FRONT.test(b[j]) && b[j] !== 'nicht' || b[j - 1] === 'nicht') continue;
        if (DETERMINERS.test(b[j - 1]) || PREP.test(b[j - 1]) || OPENS.test(b[j - 1])) continue;
        if (nouns[b[j]] && !nouns[b[j - 1]] && !PRON.test(b[j - 1]) && !NO_FRONT.test(b[j - 1]) && j > v + 1) continue;
        out.push(b.slice(0, j).concat([a[i]], b.slice(j)));
      }
    }
    return out;
  }
  function sameOrderVariant(a, u, src) {
    var uj = u.join(' '), nouns = nounsOf(src), comma = String(src).indexOf(',');
    var head = comma < 0 ? a.length : toks(String(src).slice(0, comma)).length;
    // an article or preposition keeps the word after it
    for (var y = 0; y < a.length - 1; y++) {
      if ((DETERMINERS.test(a[y]) || PREP.test(a[y])) && a.indexOf(a[y]) === a.lastIndexOf(a[y]) && u[u.indexOf(a[y]) + 1] !== a[y + 1]) return false;
    }
    // a pronoun subject stands right beside the verb, before or after it
    var p = -1, n = 0;
    for (var x = 0; x < head; x++) if (/^(ich|du|er|wir|man)$/.test(a[x])) { p = x; n++; }
    if (n === 1 && head > 2) {
      var verb = p ? a[p - 1] : a[1], q = u.indexOf(a[p]);
      if ((q ? u[q - 1] : u[1]) !== verb || u[0] === 'es' && a[0] !== 'es') return false;
    }
    var forms = [a].concat(adverbMoves(a, nouns, head));
    for (var i = 0; i < forms.length; i++) {
      if (forms[i].join(' ') === uj) return i > 0;
      if (inversions(forms[i], nouns, head, true).indexOf(uj) >= 0) return true;
    }
    return inversions(u, nouns, head).indexOf(a.join(' ')) >= 0;
  }
  // word-order mistakes that are certainly wrong (no "German is flexible" hint, no "I was right" button):
  // an article or preposition separated from the word it belongs to, or a statement that starts with its verb
  function clearOrderError(a, u, src) {
    for (var i = 0; i < a.length - 1; i++) {
      if (!DETERMINERS.test(a[i]) && !PREP.test(a[i])) continue;
      if (a.indexOf(a[i]) !== a.lastIndexOf(a[i])) continue;   // word occurs twice: can't tell which one
      var j = u.indexOf(a[i]);
      if (j < 0 || u[j + 1] !== a[i + 1]) return true;
    }
    if (/\?\s*$/.test(String(src))) return false;   // questions: leave it to the learner
    // the finite verb (an auxiliary or modal in the reference) must be second: only one complete phrase may stand before it
    for (var k = 1; k <= 3 && k < a.length; k++) {
      // the verb is known for sure when it is an auxiliary/modal, or when the sentence starts with a pronoun
      if (!AUX.test(a[k]) && !(k === 1 && /^(ich|du|er|sie|es|wir|ihr|man)$/.test(a[0]))) continue;
      var p = u.indexOf(a[k]);
      if (p === 0) return true;
      if (p > 0 && a.join(' ').indexOf(u.slice(0, p).join(' ')) < 0) return true;
      // the participle / infinitive closes the sentence
      var last = a[a.length - 1];
      if (AUX.test(a[k]) && !AUX.test(last) && u[u.length - 1] !== last && u.indexOf(last) >= 0) return true;
      break;
    }
    return false;
  }
  var AUX = /^(habe|hast|hat|haben|habt|hatte|hattest|hatten|bin|bist|ist|sind|seid|war|warst|waren|wird|werde|wirst|werden|werdet|wurde|wurden|kann|kannst|koennen|konnte|konnten|muss|musst|muessen|musste|mussten|will|willst|wollen|wollte|wollten|soll|sollst|sollen|sollte|sollten|darf|darfst|duerfen|durfte|moechte|moechtest|moechten|wuerde|wuerdest|wuerden|haette|haetten|waere|waeren|koennte|koennten|muesste|sollte)$/;
  // capitals in a translation that counts: each word as in the model answers, the first word with a capital
  function translationCase(value, accepted) {
    var forms = {}, out = [];
    accepted.forEach(function (s) {
      String(s).trim().split(/\s+/).map(bare).filter(Boolean).forEach(function (w, i) {
        if (!i) return;   // the first word is capitalised only because it comes first
        var f = forms[w.toLowerCase()] || (forms[w.toLowerCase()] = []);
        if (f.indexOf(w) < 0) f.push(w);
      });
    });
    String(value).trim().split(/\s+/).map(bare).filter(Boolean).forEach(function (w, i) {
      var f = forms[w.toLowerCase()];
      if (!i) { if (w.charAt(0) !== w.charAt(0).toUpperCase()) out.push(w.charAt(0).toUpperCase() + w.slice(1)); }
      else if (f && f.indexOf(w) < 0 && out.indexOf(f[0]) < 0) out.push(f[0]);
    });
    return out;
  }
  // Every German word the app knows (all correct sentences and the word list), normalised. A word written
  // instead of another one is a typo only if it does not exist: "hatte" for "hätte", "dich" for "mich",
  // "legt" for "liegt" are grammar or vocabulary mistakes.
  var REAL = ('hatte hattest hatten hattet haette haettest haetten haettet wurde wurdest wurden wurdet wuerde wuerdest wuerden wuerdet ' +
    'war warst waren wart waere waerst waeren waert konnte konntest konnten konntet koennte koenntest koennten koenntet ' +
    'musste musstest mussten musstet muesste muesstest muessten muesstet durfte durften duerfte duerften mochte mochten moechte moechten ' +
    'mich dich sich mir dir wir ihr ihm ihn ihnen uns euch wen wem wer was wann wenn wo wie den denn dem das dass ' +
    'liegt legt liegen legen lag lagen legte sitzt setzt sitzen setzen steht stellt haengt fahrt faehrt fahren fuhren fuehren lasst laesst ' +
    'kam kaeme kamen kaemen ging ginge gab gaebe schon schoen').split(' ');
  var known = null;
  function isWord(w) {
    if (!known) {
      known = {};
      var add = function (s) { toks(s).forEach(function (x) { if (x) known[x] = true; }); };
      REAL.forEach(function (x) { known[x] = true; });
      Object.keys(G.itemIndex).forEach(function (id) {
        var ex = info(id).ex;
        if (ex.t === 'm') return;
        add(answerText(ex));
        (ex.alt || []).forEach(add);
      });
      G.vocab.list.forEach(function (v) { add(v.de); });
    }
    return known[w] === true;
  }
  function gradeTranslation(value, accepted) {
    var r = gradeTranslationWords(value, accepted);
    return r.ok ? addNote(r, caseNote(translationCase(value, accepted))) : r;
  }
  function gradeTranslationWords(value, accepted) {
    var u = toks(value), uj = u.join(' '), best = null;
    if (!u.length) return { ok: false };
    for (var k = 0; k < accepted.length; k++) {
      var a = toks(accepted[k]);
      if (a.join(' ') === uj) return { ok: true };
      // valid word-order variant (fronted adverbial, subject after the verb) → correct
      if (u.length === a.length && sameOrderVariant(a, u, accepted[k]))
        return { ok: true, note: tr('Andere Wortstellung, auch richtig. Musterlösung: {a}', { a: accepted[k] }) };
      var r = { a: a, src: accepted[k], score: 0 };
      if (a.length === u.length) {
        var typos = [], forms = [], other = [];
        for (var i = 0; i < a.length; i++) {
          if (a[i] === u[i]) continue;
          var dist = lev(a[i], u[i]);
          // ending-only differences (eine/einen, gute/guten) are grammar, not spelling
          var sameStem = a[i].slice(0, -2) === u[i].slice(0, -2) || a[i].indexOf(u[i]) === 0 || u[i].indexOf(a[i]) === 0;
          if (DETERMINERS.test(a[i]) && DETERMINERS.test(u[i])) forms.push(i);
          else if (dist <= (a[i].length > 6 ? 2 : 1) && !sameStem && !isWord(u[i])) typos.push(i);
          else if (sameStem) forms.push(i);
          else other.push(i);
        }
        r.score = a.length - typos.length * 0.2 - forms.length - other.length * 1.5;
        r.kind = (!forms.length && !other.length) ? 'typo' : (!other.length ? 'form' : 'words');
        r.mark = typos.concat(forms, other);
      } else if (Math.abs(a.length - u.length) === 1) {
        // exactly one word missing or one word too many
        var longer = a.length > u.length ? a : u, shorter = a.length > u.length ? u : a, sj = shorter.join(' ');
        for (var j = 0; j < longer.length; j++) {
          if (longer.slice(0, j).concat(longer.slice(j + 1)).join(' ') !== sj) continue;
          r.score = a.length - 1;
          if (a.length > u.length) { r.kind = 'missing'; r.mark = []; r.word = a[j]; }
          else { r.kind = 'extra'; r.mark = [j]; }
          break;
        }
        if (!r.kind) r.score = -99;
      } else r.score = -99;
      if (u.slice().sort().join(' ') === a.slice().sort().join(' ')) {
        r.kind = clearOrderError(a, u, accepted[k]) ? 'orderWrong' : 'order'; r.score = a.length - 0.5; r.mark = [];
      }
      if (!best || r.score > best.score) best = r;
    }
    if (!best || !best.kind || best.kind === 'words' && best.mark.length > Math.ceil(best.a.length / 3)) return { ok: false };
    var raw = String(value).trim().split(/\s+/).map(function (w) { return w.replace(/^[„“"'(]+|[.,!?;:“”"')]+$/g, ''); }).filter(Boolean);
    if (raw.length !== u.length) raw = u;
    var shown = raw.map(function (w, i) { return best.mark && best.mark.indexOf(i) >= 0 ? '<mark>' + esc(w) + '</mark>' : esc(w); }).join(' ');
    if (best.kind === 'typo') return { ok: true, note: tr('Schreibweise: {a}', { a: best.src }) };
    var NOTE = { form: 'Fast richtig: Artikel oder Endung prüfen.', order: 'Alle Wörter stimmen, nur die Wortstellung nicht.', orderWrong: 'Alle Wörter stimmen, aber die Wortstellung ist falsch.', words: 'Markierte Wörter prüfen.', extra: 'Ein Wort zu viel.' };
    var missing = best.kind === 'missing' && (String(best.src).split(/\s+/).map(function (w) { return w.replace(/[.,!?;:„“"]/g, ''); })
      .filter(function (w) { return translit(w.toLowerCase()) === best.word; })[0] || best.word);
    var msg = missing ? tr('Es fehlt ein Wort: {a}', { a: missing }) : tr(NOTE[best.kind]);
    return { ok: false, partial: true, note: msg, diff: shown, strict: best.kind === 'orderWrong', kind: best.kind };
  }

  // ---------- dictation ----------
  // "Can't listen now" pauses dictation for 30 minutes: no dictation in lessons and reviews until then.
  // Kept outside grammatik.v1 (like the export date), so it survives a reload but is not exported.
  // Starting dictation practice on purpose, or "Resume" in settings, ends the pause early.
  var PAUSE_KEY = 'umlaut.dict.pause', PAUSE_MS = 30 * 60000;
  var dictPause = {
    until: function (now) {
      var u = 0; now = now || Date.now();
      try { u = +localStorage.getItem(PAUSE_KEY) || 0; } catch (e) {}
      return u > now && u <= now + PAUSE_MS ? u : 0;   // a time further ahead (clock changed) does not count
    },
    start: function (now) { try { localStorage.setItem(PAUSE_KEY, String((now || Date.now()) + PAUSE_MS)); } catch (e) {} },
    clear: function () { try { localStorage.removeItem(PAUSE_KEY); } catch (e) {} },
    clock: function () {   // "14:05": 24-hour, the same in both interface languages
      var u = dictPause.until(), d = new Date(u), pad = function (n) { return (n < 10 ? '0' : '') + n; };
      return u ? pad(d.getHours()) + ':' + pad(d.getMinutes()) : '';
    }
  };
  G.dictPause = dictPause;
  function canDictate() { return !!S.state.settings.tts && G.sound.canSpeak() && G.sound.hasGermanVoice() && !dictPause.until(); }
  G.canDictate = canDictate;

  // a stand-in for a skipped dictation: its source sentence as the original exercise if that is not in this
  // lesson yet, otherwise another exercise of the same unit (typed answers first). Never matching or dictation;
  // in a unit's first lesson no rewrite, find-the-error or text exercises (as in pickForUnit).
  var SWAP_PREF = { o: 0, i: 0, u: 1, f: 1, p: 1, c: 2 };
  function swapFor(id) {
    var info = G.itemIndex[id], used = {};
    L.queueIds.forEach(function (q) { used[q] = true; });
    if (info.ex.src && !used[info.ex.src]) return info.ex.src;
    var first = L.kind === 'unit' && L.stage === 0;
    var cand = shuffle(info.unit.ids.filter(function (q) {
      var t = G.itemIndex[q].ex.t;
      return !used[q] && t in SWAP_PREF && !(first && (t === 'u' || t === 'f' || t === 'p'));
    }));
    cand.sort(function (a, b) { return SWAP_PREF[G.itemIndex[a].ex.t] - SWAP_PREF[G.itemIndex[b].ex.t]; });
    return cand[0] || null;
  }
  // not counted as wrong and not recorded; every dictation still waiting in this lesson is swapped as well.
  // One already answered wrong (waiting for its retry) is dropped and counts as done, like a test question.
  function skipDictation() {
    L.answered = true;
    if (touchUI.matches && isField(document.activeElement)) document.activeElement.blur();
    G.sound.stop();
    dictPause.start();
    var keep = [];
    [L.cur].concat(L.queue).forEach(function (e) {
      if (info(e.id).ex.t !== 'd') { keep.push(e); return; }
      if (L.attempted[e.id]) { L.solved++; return; }
      var r = swapFor(e.id);
      if (r) { keep.push({ id: r, tries: 0 }); L.queueIds.push(r); }
      else L.total--;
    });
    L.queue = keep;
    G.ui.toast(tr('Diktat für 30 Minuten pausiert'));
    if (!L.total) return close();
    next();
  }
  // turtle = slow playback
  var ICON_SLOW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.2 15.2C2.6 10.6 6 7.5 10.2 7.5s7.6 3.1 8 7.7z"/><circle cx="20.2" cy="12.6" r="2.1"/><path d="M4.4 16.2h3l-.7 2.6H4.1zM12.8 16.2h3l.3 2.6h-2.6zM1 14.8l1.6-.6.3 1.2z"/><path fill="rgba(255,255,255,.35)" d="M10.2 9.2 12.6 11l-.9 2.8H8.7L7.8 11z"/></svg>';
  function viewDictation(wrap, head, ex) {
    wrap.innerHTML = head +
      '<div class="dict-play">' +
        '<button class="play" data-rate="0.95" aria-label="' + tr('Normal') + '">' + ICON.speak + '</button>' +
        '<button class="play slow" data-rate="0.4" aria-label="' + tr('Langsam') + '">' + ICON_SLOW + '</button>' +
      '</div>' +
      fieldLabel('ans-text', tr('Schreib, was du hörst.')) +
      '<textarea id="ans-text" class="tr-input dict-input" lang="de" rows="4" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done"></textarea>' +
      '<div class="keys" aria-label="' + tr('Sonderzeichen') + '">' +
      UMLAUTS.map(function (c) { return '<button type="button" tabindex="-1" data-k="' + c + '">' + c + '</button>'; }).join('') + '</div>';
    var ta = wrap.querySelector('.tr-input');
    function play(rate) { G.sound.speak(ex.a, rate); }
    wrap.querySelectorAll('.play').forEach(function (b) {
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });   // keep the keyboard open
      b.onclick = function () { play(+b.dataset.rate); };
    });
    setTimeout(function () { if (L && L.view && L.view.el === wrap && !L.answered) play(0.95); }, 350);
    ta.addEventListener('input', function (e) { capitalizeSentences(ta, e); ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; updateCheck(); });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (L.answered) next(); else check(); }
    });
    function insert(ch) {
      if (L.answered) return;
      var s = ta.selectionStart, en = ta.selectionEnd;
      ta.value = ta.value.slice(0, s) + ch + ta.value.slice(en);
      ta.focus(); ta.setSelectionRange(s + 1, s + 1); updateCheck();
    }
    wrap.querySelectorAll('.keys button').forEach(function (b) {
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.onclick = function () { insert(b.dataset.k); };
    });
    return {
      el: wrap, insert: insert,
      focus: function () { if (window.matchMedia('(hover: hover)').matches) ta.focus({ preventScroll: true }); },
      ready: function () { return ta.value.trim().length > 0; },
      grade: function () { return gradeDictation(ta.value, ex.a); },
      reveal: function (ok) { ta.readOnly = true; ta.classList.add(ok ? 'ok' : 'bad'); },
      key: function () { return false; }
    };
  }
  // Dictation is graded on spelling: same words in the same order; capitals count; punctuation does not.
  function dWords(s) {
    return String(s).replace(/[„“”"«»‚‘’]/g, '').split(/\s+/).map(function (w) { return w.replace(/^[(\[]+|[.,!?;:)\]]+$/g, ''); }).filter(Boolean);
  }
  // sie/Sie, ihr/Ihr, ihnen/Ihnen … sound the same, and often both fit ("Ich bitte sie/Sie um Hilfe"): either is right
  // then. The capital still counts at the start of a sentence and where grammar allows one reading only. Only clear
  // cases are listed; in doubt there is no remark, because the learner cannot hear the difference.
  var SIE = /^(sie|ihnen|ihr|ihre[nmrs]?)$/i;
  var NOT_VERB = /^(nicht|jetzt|oft|erst|fast|selbst|sonst|dort|seit|mit)$/;
  function singular(w) { return /(t|te)$/.test(w) && !NOT_VERB.test(w) || /^(sei|habe|werde|will|kann|muss|soll|darf|mag|war|wurde)$/.test(w); }
  // for each word of the sentence: may its first letter be either way?
  function eitherCase(ref) {
    var raw = String(ref).split(/\s+/).filter(function (w) { return dWords(w).length; }), a = dWords(ref);
    return a.map(function (w, i) {
      if (!SIE.test(w) || !i || /[.!?:][“”"]?$/.test(raw[i - 1])) return false;
      var prev = a[i - 1], next = a[i + 1] || '';
      // "Nehmen Sie Platz!", "Bitte warten Sie."
      if (w === 'Sie' && /en$/.test(prev) && (i === 1 && /!$/.test(ref) || i === 2 && a[0] === 'Bitte')) return false;
      // "Wo wohnt ihr?", "Habt ihr euch …": you (plural); "Ihr" would need a noun after it
      if (w === 'ihr' && /[td]$/.test(prev) && (!next || /^(am|euch|schon|aus)$/.test(next))) return false;
      if (w === 'sie') {
        // "…, sie habe keine Zeit", "aber sie spricht …": one person, "Sie" takes the plural
        if ((/,$/.test(raw[i - 1]) || /^(aber|denn|und)$/.test(prev)) && singular(next)) return false;
        // "weil sie in Wien studieren will": the verb closes the clause
        if (/^(weil|dass|obwohl|nachdem|seitdem|bevor|ob|wenn|als)$/i.test(prev)) {
          for (var k = i; k < raw.length - 1 && !/[,.;!?]$/.test(raw[k]); k++);
          if (k > i && singular(a[k])) return false;
        }
      }
      return true;
    });
  }
  // Numbers sound the same as digits or words: "1990" = "neunzehnhundertneunzig", "2,9" = "zwei Komma neun".
  var ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf', 'dreizehn', 'vierzehn', 'fuenfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  var TENS = ['', '', 'zwanzig', 'dreissig', 'vierzig', 'fuenfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function numWord(n, hundreds) {   // hundreds: "fünfzehnhundert" instead of "tausendfünfhundert"
    if (n < 20) return ONES[n];
    if (n < 100) return (n % 10 ? (n % 10 === 1 ? 'ein' : ONES[n % 10]) + 'und' : '') + TENS[Math.floor(n / 10)];
    var by = n < 1000 || hundreds ? 100 : 1000, h = Math.floor(n / by);
    return (h === 1 ? '' : numWord(h).replace(/eins$/, 'ein')) + (by === 100 ? 'hundert' : 'tausend') + (n % by ? numWord(n % by) : '');
  }
  function spoken(s, hundreds) {
    return s.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1').replace(/(\d)[:.]00$/, '$1').replace(/(\d)[.,](\d+)/g, function (x, a, b) {
      return a + 'komma' + b.split('').map(function (c) { return ONES[+c]; }).join('');
    }).replace(/\d+/g, function (d) { var n = +d; return n < 1e6 ? numWord(n, hundreds && n >= 1100 && n < 2000) : d; })
      .replace(/(^|tausend)ein(hundert|tausend)/g, '$1$2').replace(/-/g, '');
  }
  // two official spellings of the same words
  var TWO_WAYS = /^(zuhause|nachhause|sodass|aufgrund|mithilfe|infrage|zugunsten|zulasten|kennen(zu)?(ge)?lernt?(en)?)$/;
  // Do these words of the sentence and of the learner sound the same though they are written differently?
  // null = no, '' = both spellings are fine, 'spell' = right, but show the spelling (missing or extra hyphen)
  function soundsSame(as, us) {
    var A = translit(as.join('').toLowerCase()), U = translit(us.join('').toLowerCase());
    if (as.length > 1 || us.length > 1 && !/[-\d]/.test(A)) return A === U && TWO_WAYS.test(A) ? '' : null;
    if (/\d/.test(A + U)) {
      var u1 = spoken(U), u2 = spoken(U, true), a1 = spoken(A), a2 = spoken(A, true);
      return u1 === a1 || u1 === a2 || u2 === a2 ? (/-/.test(A) && us.length > 1 ? 'spell' : '') : null;
    }
    if (/-/.test(A + U)) return A.replace(/-/g, '') === U.replace(/-/g, '') ? 'spell' : null;
    return A.replace('selbststaend', 'selbstaend') === U.replace('selbststaend', 'selbstaend') ? '' : null;
  }
  function gradeDictation(value, ref) {
    value = String(value).replace(/\s*%/g, ' Prozent').replace(/\s*€/g, ' Euro').replace(/([^\d\s]),(?=[^\d\s])/g, '$1, ').replace(/(^|\s)[-–—]+(?=\s|$)/g, '$1');
    var u = dWords(value), a = dWords(ref), either = eitherCase(ref);
    if (!u.length) return { ok: false };
    var loose = function (w) { return translit(w.toLowerCase()); };
    // block[i][j] = [words of the sentence, words of the learner, remark] ending at i, j that sound the same
    var block = a.map(function () { return []; });
    function findBlock(i, j) {
      for (var p = 1; p <= 2 && p <= i; p++) for (var q = 1; q <= 6 && q <= j; q++) {
        if (p === 2 && q > 2) break;
        var how = soundsSame(a.slice(i - p, i), u.slice(j - q, j));
        if (how !== null && !(p === 1 && q === 1 && loose(a[i - 1]) === loose(u[j - 1])) && d[i - p][j - q] < d[i][j]) { d[i][j] = d[i - p][j - q]; block[i - 1][j - 1] = [p, q, how]; }
      }
    }
    // word-level alignment (Levenshtein with backtrace)
    var m = a.length, n = u.length, d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (loose(a[i - 1]) === loose(u[j - 1]) ? 0 : 1));
      findBlock(i, j);
    }
    var marks = [], missing = [], caseMarks = [], caseFix = [], spelled = false;
    i = m; j = n;
    while (i > 0 || j > 0) {
      var b = i > 0 && j > 0 && block[i - 1][j - 1];
      if (b) { if (b[2]) spelled = true; i -= b[0]; j -= b[1]; }
      else if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (loose(a[i - 1]) === loose(u[j - 1]) ? 0 : 1)) {
        if (loose(a[i - 1]) !== loose(u[j - 1])) marks.push(j - 1);
        else if (a[i - 1] !== u[j - 1] && !(either[i - 1] && a[i - 1].slice(1) === u[j - 1].slice(1))) {
          if (a[i - 1].toLowerCase() === u[j - 1].toLowerCase()) { caseMarks.push(j - 1); caseFix.unshift(a[i - 1]); }   // Gross-/Kleinschreibung
          else spelled = true;                                                               // ae for ä, ss for ß
        }
        i--; j--;
      } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) { missing.unshift(a[i - 1]); i--; }
      else { marks.push(j - 1); j--; }
    }
    // only capitals wrong: right, with the capitals corrected (the Pencil often cannot tell s/S, w/W, z/Z …)
    var errors = marks.length + missing.length;
    if (!errors) return addNote(spelled ? { ok: true, note: tr('Schreibweise: {a}', { a: ref }) } : { ok: true }, caseNote(caseFix));
    if (d[m][n] > Math.max(1, Math.ceil(m / 4))) return { ok: false };
    var all = marks.concat(caseMarks);
    var shown = u.map(function (w, k) { return all.indexOf(k) >= 0 ? '<mark>' + esc(w) + '</mark>' : esc(w); }).join(' ');
    var notes = [];
    if (marks.length) notes.push(tr(marks.length === 1 ? '1 Fehler' : '{n} Fehler', { n: marks.length }));
    if (missing.length) notes.push(tr('Es fehlt: {a}', { a: missing.join(', ') }));
    if (caseMarks.length) notes.push(tr('Groß- und Kleinschreibung prüfen.'));
    return { ok: false, partial: true, note: notes.join(' '), diff: shown, strict: true };
  }

  // rewrite: the task ("Passiv", "Mit trotz" …) is the title; the source sentence can be copied into the box to edit it
  function taskTitle(p) {
    if (!p) return tr('Forme den Satz um.');
    var own = tr(p), m = /^Mit (.+)$/.exec(p);
    return own === p && m ? tr('Mit {w}', { w: m[1] }) : own;
  }
  var ICON_COPY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h11a2 2 0 0 1 2 2v11h-2V5H8zM4 7h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm0 2v11h11V9z"/></svg>';
  function viewRewrite(wrap, head, ex) {
    var v = viewTranslate(wrap, head + '<div class="sentence tf-src" lang="de"><span>' + esc(ex.q) + '</span>' +
      '<button type="button" class="tf-copy" aria-label="' + tr('Satz übernehmen') + '">' + ICON_COPY + '</button></div>', ex);
    var ta = wrap.querySelector('.tr-input'), cp = wrap.querySelector('.tf-copy');
    cp.addEventListener('mousedown', function (e) { e.preventDefault(); });
    cp.onclick = function () {
      if (L.answered) return;
      ta.value = ex.q;
      ta.dispatchEvent(new Event('input'));
      ta.focus();
    };
    return v;
  }

  // A real <label> for every answer field. iOS ignores aria-label when it guesses what a field is for and reads the text
  // before it instead: a question mentioning "Telefon" or "Deutschland" then offers phone numbers or addresses.
  function fieldLabel(id, text) { return '<label class="sr-only" for="' + id + '">' + esc(text) + '</label>'; }

  function viewTranslate(wrap, head, ex) {
    wrap.innerHTML = head +
      fieldLabel('ans-text', tr(ex.t === 'u' ? 'Dein Satz' : 'Deine Übersetzung')) +
      '<textarea id="ans-text" class="tr-input" lang="de" rows="3" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done"></textarea>' +
      '<div class="keys" aria-label="' + tr('Sonderzeichen') + '">' +
      UMLAUTS.map(function (c) { return '<button type="button" tabindex="-1" data-k="' + c + '">' + c + '</button>'; }).join('') + '</div>';
    var ta = wrap.querySelector('.tr-input');
    ta.addEventListener('input', function (e) { capitalizeSentences(ta, e); ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; updateCheck(); });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (L.answered) next(); else check(); }
    });
    function insert(ch) {
      if (L.answered) return;
      var s = ta.selectionStart, en = ta.selectionEnd;
      ta.value = ta.value.slice(0, s) + ch + ta.value.slice(en);
      ta.focus(); ta.setSelectionRange(s + 1, s + 1); updateCheck();
    }
    wrap.querySelectorAll('.keys button').forEach(function (b) {
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.onclick = function () { insert(b.dataset.k); };
    });
    var accepted = [ex.a].concat(ex.alt || []);
    return {
      el: wrap, insert: insert, override: true,
      focus: function () { if (window.matchMedia('(hover: hover)').matches) ta.focus({ preventScroll: true }); },
      ready: function () { return ta.value.trim().length > 0; },
      grade: function () { return gradeTranslation(ta.value, accepted); },
      reveal: function (ok) { ta.readOnly = true; ta.classList.add(ok ? 'ok' : 'bad'); },
      key: function () { return false; }
    };
  }

  function viewChoice(wrap, head, ex) {
    var opts = shuffle(ex.o.map(function (o, i) { return { text: o, ok: i === 0 }; }));
    var short = opts.every(function (o) { return o.text.length <= 16; }) && opts.length % 2 === 0;
    var nGaps = (ex.q.match(/___/g) || []).length;
    wrap.innerHTML = head +
      '<div class="sentence" lang="de">' + sentenceHTML(ex.q, function (i) { return '<span class="gap" data-g="' + i + '"> </span>'; }) +
      (ex.h ? ' <span class="hint">(' + esc(ex.h) + ')</span>' : '') + '</div>' +
      '<div class="options answers' + (short ? ' two' : '') + '" role="group" aria-label="' + tr('Antworten') + '">' +
      opts.map(function (o, i) {
        return '<button class="opt" lang="de" aria-pressed="false" data-i="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + esc(o.text) + '</span></button>';
      }).join('') + '</div>';
    var sel = -1;
    var btns = wrap.querySelectorAll('.opt');
    function choose(i) {
      if (L.answered) return;
      sel = i;
      btns.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
      var parts = opts[i].text.split(' / ');
      wrap.querySelectorAll('.gap').forEach(function (g, gi) {
        g.textContent = nGaps > 1 ? (parts[gi] || parts[parts.length - 1]) : opts[i].text;
        g.classList.add('filled');
      });
      G.sound.tap();
      updateCheck();
    }
    btns.forEach(function (b, i) { b.onclick = function () { choose(i); }; });
    return {
      el: wrap,
      ready: function () { return sel >= 0; },
      picked: function () { return sel >= 0 ? opts[sel].text : null; },
      grade: function () { return { ok: opts[sel].ok }; },
      reveal: function () {
        btns.forEach(function (b, j) {
          b.disabled = true;
          if (opts[j].ok) b.classList.add('ok');
          else if (j === sel) b.classList.add('bad');
          if (j === sel) b.classList.add('hit');
        });
        var good = sel >= 0 && opts[sel].ok;
        wrap.querySelectorAll('.gap').forEach(function (g) { g.classList.add(good ? 'ok' : 'bad'); });
      },
      key: function (k) {
        var n = parseInt(k, 10);
        if (n >= 1 && n <= opts.length) { choose(n - 1); return true; }
        return false;
      }
    };
  }

  // short text with several gaps: right only when every gap is right; each gap is marked on its own
  // a gap hint is a base form ("haben") or, for small words, a kind ("#Grund") shown with the first letter: "原因 · w…"
  function gapHint(h, answer) {
    if (h.charAt(0) !== '#') return h;
    var k = tr(h);
    return (k === h ? h.slice(1) : k) + ' · ' + answer.charAt(0) + '…';
  }
  function viewText(wrap, head, ex) {
    var hints = ex.hints || [];
    wrap.innerHTML = head +
      '<div class="sentence ptext" lang="de">' + sentenceHTML(ex.q, function (i) {
        return fieldLabel('ans-' + i, tr('Lücke {n}', { n: i + 1 })) +
          '<input id="ans-' + i + '" class="gap-input" type="text" lang="de" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="next">' +
          (hints[i] ? ' <span class="hint">(' + esc(gapHint(hints[i], ex.gaps[i][0])) + ')</span>' : '');
      }) + '</div>' +
      '<div class="keys" aria-label="' + tr('Sonderzeichen') + '">' +
      UMLAUTS.map(function (c) { return '<button type="button" tabindex="-1" data-k="' + c + '">' + c + '</button>'; }).join('') +
      '</div>';
    var inps = Array.prototype.slice.call(wrap.querySelectorAll('.gap-input')), last = inps[0];
    inps.forEach(function (inp, k) {
      inp.style.width = (ex.gaps[k].reduce(function (m, a) { return Math.max(m, a.length); }, 4) + 2.5) + 'ch';
      inp.addEventListener('focus', function () { last = inp; });
      inp.addEventListener('input', updateCheck);
      inp.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault(); e.stopPropagation();
        if (L.answered) next();
        else if (inps[k + 1]) inps[k + 1].focus();
        else check();
      });
    });
    function insert(ch) {
      if (L.answered) return;
      var inp = last, s = inp.selectionStart != null ? inp.selectionStart : inp.value.length;
      var en = inp.selectionEnd != null ? inp.selectionEnd : inp.value.length;
      inp.value = inp.value.slice(0, s) + ch + inp.value.slice(en);
      inp.focus();
      inp.setSelectionRange(s + 1, s + 1);
      updateCheck();
    }
    wrap.querySelectorAll('.keys button').forEach(function (b) {
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.onclick = function () { insert(b.dataset.k); };
    });
    function gapOK(k) { return matchAnswer(inps[k].value, ex.gaps[k], gapAtStart(ex.q, k)).ok; }
    var marks = [];
    return {
      el: wrap,
      insert: insert,
      focus: function () { if (window.matchMedia('(hover: hover)').matches) inps[0].focus({ preventScroll: true }); },
      ready: function () { return inps.every(function (i) { return i.value.trim().length > 0; }); },
      given: function () { return inps.map(function (inp, k) { return { v: inp.value, ok: gapOK(k) }; }); },
      grade: function () {
        marks = inps.map(function (_, k) { return gapOK(k); });
        var n = marks.filter(Boolean).length, fix = [];
        inps.forEach(function (inp, k) { fix = fix.concat(matchAnswer(inp.value, ex.gaps[k], gapAtStart(ex.q, k)).fix); });
        return n === inps.length ? addNote({ ok: true }, caseNote(fix)) : { ok: false, note: tr('{n} von {m} Lücken richtig', { n: n, m: inps.length }) };
      },
      reveal: function () { inps.forEach(function (inp, k) { inp.readOnly = true; inp.classList.add(marks[k] ? 'ok' : 'bad'); }); },
      key: function () { return false; }
    };
  }

  // find the error: tap the wrong word, then write it correctly
  function viewFix(wrap, head, ex) {
    var words = ex.q.split(' '), answers = arr(ex.a), sel = -1;
    wrap.innerHTML = head +
      '<div class="sentence fx" lang="de">' + words.map(function (w, i) {
        return '<button type="button" class="fx-w" data-i="' + i + '">' + esc(w) + '</button>';
      }).join(' ') + '</div>' +
      '<div class="fx-fix" hidden>' + fieldLabel('ans-fix', tr('Verbesserung')) +
        '<input id="ans-fix" class="gap-input fx-in" type="text" lang="de" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"></div>' +
      '<div class="keys" aria-label="' + tr('Sonderzeichen') + '" hidden>' +
      UMLAUTS.map(function (c) { return '<button type="button" tabindex="-1" data-k="' + c + '">' + c + '</button>'; }).join('') +
      '</div>';
    var inp = wrap.querySelector('.fx-in'), box = wrap.querySelector('.fx-fix'), keys = wrap.querySelector('.keys');
    function core(w) { return EDGE.exec(w)[2]; }
    wrap.querySelectorAll('.fx-w').forEach(function (b) {
      b.onclick = function () {
        if (L.answered) return;
        var prev = wrap.querySelector('.fx-w.sel'); if (prev) prev.classList.remove('sel');
        b.classList.add('sel');
        sel = +b.dataset.i;
        box.hidden = false; keys.hidden = false;
        inp.value = core(words[sel]);
        inp.focus();
        inp.select();
        updateCheck();
      };
    });
    inp.addEventListener('input', updateCheck);
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (L.answered) next(); else check(); }
    });
    function insert(ch) {
      if (L.answered || sel < 0) return;
      var s = inp.selectionStart != null ? inp.selectionStart : inp.value.length;
      var en = inp.selectionEnd != null ? inp.selectionEnd : inp.value.length;
      inp.value = inp.value.slice(0, s) + ch + inp.value.slice(en);
      inp.focus();
      inp.setSelectionRange(s + 1, s + 1);
      updateCheck();
    }
    keys.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.onclick = function () { insert(b.dataset.k); };
    });
    return {
      el: wrap,
      insert: insert,
      focus: function () {},
      // something chosen and changed
      ready: function () { return sel >= 0 && inp.value.trim().length > 0 && norm(inp.value) !== norm(core(words[sel])); },
      grade: function () {
        if (sel !== ex.bad) return { ok: false };
        var r = matchAnswer(inp.value, answers, sel === 0);
        return r.ok ? { ok: true, note: r.note } : { ok: false };
      },
      reveal: function (ok) {
        inp.readOnly = true; inp.classList.add(ok ? 'ok' : 'bad');
        var s = wrap.querySelector('.fx-w.sel'); if (s) s.classList.add(ok ? 'ok' : 'bad');
        if (!ok) wrap.querySelector('.fx-w[data-i="' + ex.bad + '"]').classList.add('was');
      },
      key: function () { return false; }
    };
  }

  // word card: the meaning is shown, the learner writes the German word (nouns with article, and the plural if it has one)
  var ARTICLE = /^(der|die|das)$/;
  function cardForms(de) {
    // "der/die Jugendliche" → both; "sich kümmern" → with or without sich (with is the full answer)
    var m = /^(der|die|das)\/(der|die|das) (.+)$/.exec(de);
    if (m) return [m[1] + ' ' + m[3], m[2] + ' ' + m[3], de];
    return [de];
  }
  function gradeCard(ex, word, plural) {
    var v = norm(word), forms = cardForms(ex.de), ok = false, note = null, fix = [], i;
    for (i = 0; i < forms.length; i++) if (v === norm(forms[i])) { ok = true; fix = caseWords(word, forms[i], ARTICLE.test(v.split(' ')[0])); }
    if (!ok) for (i = 0; i < forms.length; i++) if (translit(v) === translit(norm(forms[i]))) { ok = true; note = tr('Schreibweise: {a}', { a: ex.de }); }
    if (!ok && /^sich /.test(ex.de) && norm(ex.de.slice(5)) === v) { ok = true; note = tr('Mit sich: {a}', { a: ex.de }); }
    if (!ok && ex.type === 'n') {
      // right noun, wrong or missing article
      var noun = ex.de.replace(/^(der|die|das) /, ''), w = v.split(' ');
      var given = w.length > 1 && ARTICLE.test(w[0]) ? w.slice(1).join(' ') : v;
      if (translit(given) === translit(norm(noun))) note = tr('Artikel: {a}', { a: ex.de });
    }
    if (ex.pl && plural != null) {
      var p = norm(plural).replace(/^die /, ''), pok = false;
      for (i = 0; i < ex.pl.length; i++) {
        if (p === norm(ex.pl[i])) { pok = true; fix = fix.concat(caseWords(String(plural).trim().replace(/^die /i, ''), ex.pl[i])); }
        else if (translit(p) === translit(norm(ex.pl[i]))) { pok = true; note = note || tr('Schreibweise: {a}', { a: ex.pl[i] }); }
      }
      if (!pok) { if (ok) note = tr('Plural: {a}', { a: 'die ' + ex.pl[0] }); ok = false; }
    }
    return ok ? addNote({ ok: true, note: note }, caseNote(fix)) : { ok: ok, note: note };
  }
  function viewCard(wrap, head, ex) {
    var noun = ex.type === 'n';
    function field(id, label, ph, pre) {
      return '<div class="card-field">' + fieldLabel(id, label) + (pre ? '<span class="card-pre" aria-hidden="true">' + pre + '</span>' : '') +
        '<input id="' + id + '" class="gap-input card-in" type="text" lang="de" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="' + (pre ? 'done' : ex.pl ? 'next' : 'done') + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '></div>';
    }
    // nouns: the article is picked with three buttons, only the word is typed
    var arts = noun ? cardForms(ex.de).map(function (f) { return f.split(' ')[0]; }).filter(function (a) { return ARTICLE.test(a); }) : [];
    wrap.innerHTML = head +
      '<p class="card-mean">' + esc(ex.zh || '') + '</p>' +
      (noun ? '<div class="art-pick" role="group" aria-label="' + tr('Artikel') + '">' +
        ['der', 'die', 'das'].map(function (a) { return '<button type="button" class="opt art" lang="de" aria-pressed="false" data-art="' + a + '">' + a + '</button>'; }).join('') +
      '</div>' : '') +
      '<div class="card-fields">' +
        field('ans-w', tr('Antwort'), '') +
        (ex.pl ? '<small class="card-lbl">' + tr('Plural') + '</small>' + field('ans-pl', tr('Plural'), '', 'die') : '') +
      '</div>' +
      '<div class="keys" aria-label="' + tr('Sonderzeichen') + '">' +
      UMLAUTS.map(function (c) { return '<button type="button" tabindex="-1" data-k="' + c + '">' + c + '</button>'; }).join('') +
      '</div>';
    var inps = Array.prototype.slice.call(wrap.querySelectorAll('.card-in')), last = inps[0];
    inps.forEach(function (inp, k) {
      inp.addEventListener('focus', function () { last = inp; });
      inp.addEventListener('input', updateCheck);
      inp.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault(); e.stopPropagation();
        if (L.answered) next();
        else if (inps[k + 1]) inps[k + 1].focus();
        else check();
      });
    });
    function insert(ch) {
      if (L.answered) return;
      var inp = last, s = inp.selectionStart != null ? inp.selectionStart : inp.value.length;
      var en = inp.selectionEnd != null ? inp.selectionEnd : inp.value.length;
      inp.value = inp.value.slice(0, s) + ch + inp.value.slice(en);
      inp.focus();
      inp.setSelectionRange(s + 1, s + 1);
      updateCheck();
    }
    wrap.querySelectorAll('.keys button').forEach(function (b) {
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.onclick = function () { insert(b.dataset.k); };
    });
    var art = null, artBtns = Array.prototype.slice.call(wrap.querySelectorAll('.art'));
    artBtns.forEach(function (b) {
      b.onclick = function () {
        if (L.answered) return;
        art = b.dataset.art;
        artBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        updateCheck();
        if (!inps[0].value.trim()) inps[0].focus({ preventScroll: true });
      };
    });
    // an article typed into the field still counts (old habit), otherwise the picked one is put in front
    function typedArt() { var w = norm(inps[0].value).split(' '); return w.length > 1 && ARTICLE.test(w[0]) ? w[0] : null; }
    function word() { return noun && !typedArt() && art ? art + ' ' + inps[0].value.trim() : inps[0].value; }
    var res = null;
    return {
      el: wrap,
      insert: insert,
      focus: function () { if (window.matchMedia('(hover: hover)').matches) inps[0].focus({ preventScroll: true }); },
      ready: function () { return (!noun || art || typedArt()) && inps.every(function (i) { return i.value.trim().length > 0; }); },
      grade: function () { res = gradeCard(ex, word(), ex.pl ? inps[1].value : null); return res; },
      reveal: function (ok) {
        inps.forEach(function (inp) { inp.readOnly = true; inp.classList.add(ok ? 'ok' : 'bad'); });
        var chosen = typedArt() || art;
        artBtns.forEach(function (b) {
          b.disabled = true;
          var a = b.dataset.art, right = arts.indexOf(a) >= 0;
          if (a === chosen) b.classList.add(right ? 'ok' : 'bad');
          else if (right && arts.indexOf(chosen) < 0) b.classList.add('ok');
        });
      },
      key: function () { return false; }
    };
  }

  function viewInput(wrap, head, ex) {
    var answers = arr(ex.a);
    var longest = answers.reduce(function (m, a) { return Math.max(m, a.length); }, 4);
    wrap.innerHTML = head +
      '<div class="sentence" lang="de">' + sentenceHTML(ex.q, function (i) {
        return fieldLabel('ans-' + i, tr('Antwort')) + '<input id="ans-' + i + '" class="gap-input" type="text" lang="de" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" style="width:' + (longest + 2.5) + 'ch">';
      }) + (ex.h ? ' <span class="hint">(' + esc(ex.h) + ')</span>' : '') + '</div>' +
      '<div class="keys" aria-label="' + tr('Sonderzeichen') + '">' +
      UMLAUTS.map(function (c) { return '<button type="button" tabindex="-1" data-k="' + c + '">' + c + '</button>'; }).join('') +
      '</div>';
    var inp = wrap.querySelector('.gap-input');
    inp.addEventListener('input', updateCheck);
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (L.answered) next(); else check(); }
    });
    function insert(ch) {
      if (L.answered) return;
      var s = inp.selectionStart != null ? inp.selectionStart : inp.value.length;
      var en = inp.selectionEnd != null ? inp.selectionEnd : inp.value.length;
      inp.value = inp.value.slice(0, s) + ch + inp.value.slice(en);
      inp.focus();
      inp.setSelectionRange(s + 1, s + 1);
      updateCheck();
    }
    wrap.querySelectorAll('.keys button').forEach(function (b) {
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.onclick = function () { insert(b.dataset.k); };
    });
    return {
      el: wrap,
      insert: insert,
      focus: function () { if (window.matchMedia('(hover: hover)').matches) inp.focus({ preventScroll: true }); },
      ready: function () { return inp.value.trim().length > 0; },
      given: function () { return inp.value; },
      grade: function () {
        var r = matchAnswer(inp.value, answers, gapAtStart(ex.q, 0));
        return r.ok ? { ok: true, note: r.note } : { ok: false };
      },
      reveal: function (ok) { inp.readOnly = true; inp.classList.add(ok ? 'ok' : 'bad'); },
      key: function () { return false; }
    };
  }

  function viewOrder(wrap, head, ex) {
    var target = ex.a.replace(/[.!?]$/, '').replace(/,/g, '');
    var words = target.split(' ').concat(ex.x || []);
    var tiles = shuffle(words.map(function (w, i) { return { w: w, i: i }; }));
    // avoid giving the solution away by chance
    if (tiles.map(function (t) { return t.w; }).join(' ') === target && tiles.length > 2) tiles.push(tiles.shift());
    wrap.innerHTML = head +
      '<div class="build" lang="de" aria-label="' + tr('Dein Satz') + '"></div>' +
      '<div class="bank answers" lang="de">' + tiles.map(function (t, k) {
        return '<button class="tile" data-k="' + k + '">' + esc(t.w) + '</button>';
      }).join('') + '</div>';
    var build = wrap.querySelector('.build');
    var bankBtns = wrap.querySelectorAll('.bank .tile');
    var chosen = [];
    var justDragged = false;
    var shown = [];
    function redraw() {
      build.innerHTML = '';
      chosen.forEach(function (k, pos) {
        var b = document.createElement('button');
        b.className = 'tile' + (shown.indexOf(k) < 0 ? ' enter' : '');
        b.textContent = tiles[k].w;
        b.onclick = function () {
          if (L.answered || justDragged) return;
          chosen.splice(pos, 1); G.sound.tap(); redraw();
        };
        enableDrag(b, k, pos);
        build.appendChild(b);
      });
      shown = chosen.slice();
      bankBtns.forEach(function (b, k) { b.classList.toggle('ghost', chosen.indexOf(k) >= 0); });
      updateCheck();
    }
    bankBtns.forEach(function (b, k) {
      b.onclick = function () {
        if (L.answered || justDragged || chosen.indexOf(k) >= 0) return;
        chosen.push(k); G.sound.tap(); redraw();
      };
      enableDrag(b, k, -1);
    });

    // ---- drag & drop: drag a tile into the sentence, reorder it, or drag it back out ----
    function enableDrag(el, k, fromPos) {
      el.addEventListener('pointerdown', function (e) {
        if (L.answered || e.button > 0 || (fromPos < 0 && chosen.indexOf(k) >= 0)) return;
        var x0 = e.clientX, y0 = e.clientY, drag = null;
        function move(ev) {
          if (!drag) {
            if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 6) return;
            drag = startDrag(el, ev);
            try { el.releasePointerCapture && el.releasePointerCapture(ev.pointerId); } catch (e2) {}
          }
          ev.preventDefault();
          drag.px = ev.clientX; drag.py = ev.clientY;
          if (!drag.raf) drag.raf = requestAnimationFrame(function () {
            drag.raf = 0;
            drag.ghost.style.transform = 'translate3d(' + (drag.px - drag.dx) + 'px,' + (drag.py - drag.dy) + 'px,0) scale(1.06)';
            if (Math.abs(drag.px - (drag.lx || 0)) + Math.abs(drag.py - (drag.ly || 0)) > 6) {
              drag.lx = drag.px; drag.ly = drag.py;
              placeSlot(drag, drag.px, drag.py);
            }
          });
        }
        function up(ev) {
          document.removeEventListener('pointermove', move);
          document.removeEventListener('pointerup', up);
          document.removeEventListener('pointercancel', up);
          if (!drag && ev.type === 'pointerup' && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) >= 8) {
            // fast flick without intermediate move events
            drag = startDrag(el, ev);
            placeSlot(drag, ev.clientX, ev.clientY);
          }
          if (!drag) return;
          if (drag.raf) { cancelAnimationFrame(drag.raf); drag.raf = 0; }
          if (ev.type === 'pointerup') placeSlot(drag, ev.clientX, ev.clientY);
          justDragged = true;
          setTimeout(function () { justDragged = false; }, 400);
          finishDrag(drag, k, fromPos, ev.type !== 'pointercancel');
        }
        document.addEventListener('pointermove', move, { passive: false });
        document.addEventListener('pointerup', up);
        document.addEventListener('pointercancel', up);
      });
    }
    // Sortable-list behaviour: a tile dragged from the sentence keeps its own spot as the placeholder,
    // so the other tiles never jump under the finger when the drag starts.
    function startDrag(el, ev) {
      var r = el.getBoundingClientRect();
      var ghost = el.cloneNode(true);
      ghost.className = 'tile tile-drag';
      ghost.style.width = r.width + 'px';
      ghost.style.transform = 'translate3d(' + r.left + 'px,' + r.top + 'px,0) scale(1.06)';
      document.body.appendChild(ghost);
      var fromBuild = el.parentNode === build, slot;
      if (fromBuild) { slot = el; el.classList.add('slot', 'placeholder'); }
      else {
        slot = document.createElement('span');
        slot.className = 'tile slot';
        slot.style.width = r.width + 'px';
        el.classList.add('dragging');
      }
      return { el: el, ghost: ghost, slot: slot, fromBuild: fromBuild, dx: ev.clientX - r.left, dy: ev.clientY - r.top, inside: fromBuild, index: 0 };
    }
    function placeSlot(d, x, y) {
      var br = build.getBoundingClientRect();
      d.inside = x > br.left - 24 && x < br.right + 24 && y > br.top - 24 && y < br.bottom + 24;
      build.classList.toggle('over', d.inside);
      if (d.fromBuild) d.slot.classList.toggle('leaving', !d.inside);
      if (!d.inside) { if (!d.fromBuild && d.slot.parentNode) d.slot.remove(); return; }
      var items = Array.prototype.filter.call(build.children, function (c) { return c !== d.slot; });
      var ox = br.left + build.clientLeft, oy = br.top + build.clientTop;
      var idx = items.length;
      for (var i = 0; i < items.length; i++) {
        var t = items[i], left = ox + t.offsetLeft, top = oy + t.offsetTop, bottom = top + t.offsetHeight;
        if (y < top || (y <= bottom && x < left + t.offsetWidth / 2)) { idx = i; break; }
      }
      d.index = idx;
      if (d.slot.parentNode === build && items[idx] === nextTile(d.slot)) return;
      // FLIP: remember where everything was, move the slot, then glide the others into place
      var before = items.map(function (t) { return [t.offsetLeft, t.offsetTop]; });
      build.insertBefore(d.slot, items[idx] || null);
      items.forEach(function (t, j) {
        var dx = before[j][0] - t.offsetLeft, dy = before[j][1] - t.offsetTop;
        if (!dx && !dy) return;
        t.style.transition = 'none';
        t.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
        t.offsetWidth;
        t.style.transition = 'transform .16s ease';
        t.style.transform = '';
      });
    }
    function nextTile(n) { var s = n.nextSibling; while (s && s.nodeType !== 1) s = s.nextSibling; return s; }
    function finishDrag(d, k, fromPos, commit) {
      d.ghost.remove();
      d.el.classList.remove('dragging', 'slot', 'placeholder', 'leaving');
      if (!d.fromBuild) d.slot.remove();
      build.classList.remove('over');
      if (!commit) { redraw(); return; }
      var next = chosen.slice();
      if (fromPos >= 0) next.splice(fromPos, 1);
      if (d.inside) next.splice(d.index, 0, k);
      else if (fromPos < 0) return;
      chosen = next;
      G.sound.tap();
      redraw();
    }
    return {
      el: wrap,
      tiles: true,
      ready: function () { return chosen.length > 0; },
      grade: function () {
        var s = norm(chosen.map(function (k) { return tiles[k].w; }).join(' '));
        var ok = [ex.a].concat(ex.alt || []).some(function (a) { return norm(a.replace(/,/g, '')) === s; });
        return { ok: ok };
      },
      reveal: function (ok) {
        build.classList.add(ok ? 'ok' : 'bad');
        build.querySelectorAll('.tile').forEach(function (b) { b.disabled = true; });
        bankBtns.forEach(function (b) { b.disabled = true; });
      },
      key: function (k) {
        if (k === 'Backspace' && chosen.length && !L.answered) { chosen.pop(); redraw(); return true; }
        return false;
      }
    };
  }

  function viewMatch(wrap, head, ex) {
    var left = shuffle(ex.pairs.map(function (p, i) { return { t: p[0], i: i }; }));
    var right = shuffle(ex.pairs.map(function (p, i) { return { t: p[1], i: i }; }));
    wrap.innerHTML = head +
      '<div class="match answers" lang="de">' +
        '<div class="col">' + left.map(function (x) { return '<button class="opt" aria-pressed="false" data-s="l" data-i="' + x.i + '">' + esc(x.t) + '</button>'; }).join('') + '</div>' +
        '<div class="col">' + right.map(function (x) { return '<button class="opt" aria-pressed="false" data-s="r" data-i="' + x.i + '">' + esc(x.t) + '</button>'; }).join('') + '</div>' +
      '</div>';
    var sel = { l: null, r: null }, done = 0, miss = 0;
    var view = {
      el: wrap, auto: true,
      ready: function () { return done === ex.pairs.length; },
      grade: function () { return { ok: miss === 0 }; },
      reveal: function () {},
      key: function () { return false; }
    };
    wrap.querySelectorAll('.opt').forEach(function (b) {
      b.onclick = function () {
        if (L.answered || b.classList.contains('gone')) return;
        var txt = b.textContent;
        if (S.state.settings.tts && /[A-Za-zÄÖÜäöüß]{2}/.test(txt) && !/[㐀-鿿]/.test(txt) && !(ex.notDe && ex.notDe[txt])) G.sound.speak(txt.replace(/[…]/g, ''));
        var side = b.dataset.s;
        if (sel[side]) sel[side].setAttribute('aria-pressed', 'false');
        sel[side] = b;
        b.setAttribute('aria-pressed', 'true');
        if (sel.l && sel.r) {
          var a = sel.l, c = sel.r;
          sel = { l: null, r: null };
          if (a.dataset.i === c.dataset.i) {
            G.sound.tap();
            // flash green, then fade out
            [a, c].forEach(function (x) {
              x.setAttribute('aria-pressed', 'false'); x.disabled = true; x.classList.add('matched');
              setTimeout(function () { x.classList.remove('matched'); x.classList.add('gone'); }, 420);
            });
            done++;
            if (done === ex.pairs.length) setTimeout(function () {
              if (!L || L.view !== view) return;   // quit in the meantime
              var r = view.grade();
              answer(r.ok, false);
            }, 480);
          } else {
            miss++;
            G.sound.bad();
            [a, c].forEach(function (x) {
              x.setAttribute('aria-pressed', 'false');
              x.classList.remove('shake'); void x.offsetWidth; x.classList.add('shake');
              clearTimeout(x._shakeT);
              x._shakeT = setTimeout(function () { x.classList.remove('shake'); }, 600);
            });
          }
        }
      };
    });
    return view;
  }

  // ---------- finish / quit ----------
  function finish() {
    clearInterval(timerId);
    var ms = Math.min(Date.now() - L.t0, L.limit || Infinity);
    var unique = L.total;
    var perfect = Object.keys(L.wrongIds).length === 0;
    var xp = 10 + L.firstOK + (perfect ? 5 : 0);
    var before = L.unit ? S.unit(L.unit.id).lessons : 0;
    var xpBefore = S.todayXP(), goal = S.state.settings.goal;
    var acc = Math.round(100 * L.firstOK / unique);
    var res = S.finishLesson({ unitId: L.unit && L.unit.id, kind: L.kind, xp: xp, perfect: perfect, ms: ms, level: L.level, score: acc });
    var mastered = L.kind === 'unit' && before < G.need(L.unit) && before + 1 >= G.need(L.unit);
    var isTest = L.kind === 'test', passed = !outOfHearts();
    // placement test: earlier chapters are marked done (app.js); the headline names where to go on
    var place = L.kind === 'place' && G.onPlacement ? G.onPlacement(L.queueIds, L.wrongIds) : null;
    // mock test: score by part, a short verdict and units to go back to (app.js)
    var mock = L.kind === 'mock' && G.onMock ? G.onMock(L.queueIds, L.attempted, L.wrongIds, acc, ms) : null;
    var mm = Math.floor(ms / 60000), ss = Math.floor(ms / 1000) % 60;
    if (!isTest || passed) G.sound.done();
    var foot = root.querySelector('.lesson-foot');
    foot.className = 'lesson-foot';
    setResult(null);
    root.querySelector('.count').textContent = '';
    var hr = root.querySelector('.lesson-top .hearts'); if (hr) hr.remove();   // the result card shows them
    root.querySelector('.lesson-body').innerHTML =
      '<div class="done-wrap">' +
        '<div class="done-badge' + (isTest && !passed ? ' fail' : '') + '">' + (isTest && !passed ? '<span class="heart broken"><i>' + ICON.heart + '</i><i>' + ICON.heart + '</i></span>' : ICON.trophy) + '</div>' +
        '<h2' + (isTest && !passed ? ' class="fail"' : '') + '>' + (mock ? (L.timeUp ? tr('Zeit abgelaufen') : tr('TestDaF-Probe')) + ' · ' + acc + '%' : place ? (place.start ? tr('Weiter mit {ch}', { ch: place.start }) : tr('Alles bestanden!')) : isTest ? (passed ? tr('{lv} bestanden!', { lv: L.level }) : tr('Noch nicht bestanden')) : tr(mastered ? 'Einheit gemeistert!' : perfect ? 'Fehlerfrei!' : 'Lektion geschafft!')) + '</h2>' +
        (isTest && !passed ? '<p class="need">' + tr('Bis Frage {n} von {m}', { n: L.solved, m: L.total }) + '</p>' : '') +
        (place && place.done.length ? '<p class="need">' + tr('Als erledigt markiert: {list}', { list: place.done.join(', ') }) + '</p>' : '') +
        '<div class="result-cards">' +
          '<div class="rc"><small>' + tr('XP') + '</small><b>' + ICON.bolt + xp + '</b></div>' +
          (L.hearts ? '<div class="rc hp"><small>' + tr('Herzen') + '</small><b>' + ICON.heart + heartsLeft() + '/' + L.hearts + '</b></div>'
            : '<div class="rc acc"><small>' + tr('Genau') + '</small><b>' + ICON.target + acc + '%</b></div>') +
          '<div class="rc time"><small>' + tr('Zeit') + '</small><b>' + ICON.clock + mm + ':' + (ss < 10 ? '0' : '') + ss + '</b></div>' +
        '</div>' +
        '<div class="done-extra">' +
          (res.extended ? '<span class="streak-up">' + ICON.flame + tr(res.streak === 1 ? '{n} Tag' : '{n} Tage', { n: res.streak }) + '</span>' : '') +
          (xpBefore < goal && xpBefore + xp >= goal ? '<span class="goal-up">' + ICON.target + tr('Tagesziel erreicht') + '</span>' : '') +
        '</div>' +
        (mock ? mock.html : '') +
        mistakesHTML(Object.keys(L.wrongIds)) +
      '</div>';
    var fk = foot.querySelector('.foot-keys'); if (fk) fk.remove();
    foot.querySelector('.foot-in').innerHTML = '<span></span><button class="btn" data-act="end">' + tr('Weiter') + '</button>';
    var b = foot.querySelector('[data-act="end"]');
    b.onclick = close;
    setTimeout(function () { b.focus({ preventScroll: true }); }, 50);
    G.ui.wireSpeak(root.querySelector('.done-wrap'));
    root.querySelectorAll('.done-wrap [data-goto]').forEach(function (a) { a.onclick = function () { L.after = a.dataset.goto; close(); }; });
    var tipBtn = root.querySelector('[data-act="tip"]'); if (tipBtn) tipBtn.hidden = true;
    L.finished = true;
    if ((!isTest || passed) && !mock) confetti(perfect || mastered || isTest ? 90 : 40);
    G.sound.haptic([20, 60, 20]);
  }

  function mistakesHTML(ids) {
    if (!ids.length) return '';
    return '<div class="mistakes"><h3>' + tr('Fehler') + '</h3>' + ids.map(function (id) {
      var ex = info(id).ex;
      return '<div class="mrow"><p lang="de" data-say="' + esc(fullSentence(ex)) + '">' + answerHTML(ex) + '</p>' + (ex.e ? '<small>' + ex.e + '</small>' : '') + '</div>';
    }).join('') + '</div>';
  }
  G.answerText = answerText;
  G.fullSentence = fullSentence;

  function confetti(n) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = document.createElement('div');
    box.className = 'confetti';
    var colors = ['#3b5bdb', '#18a058', '#f2a900', '#e03e4f', '#8b3fd9', '#ff7a1a'];
    for (var i = 0; i < n; i++) {
      var p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
      p.style.animationDelay = Math.random() * 0.4 + 's';
      p.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      p.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg');
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 3800);
  }

  function askQuit() {
    if (!L) return;
    if (L.finished || (L.solved === 0 && !Object.keys(L.attempted).length)) return close();
    G.ui.confirm({
      title: tr('Lektion beenden?'),
      text: tr('Der Fortschritt dieser Lektion geht verloren.'),
      ok: tr('Beenden'),
      cancel: tr('Weiterlernen'),
      danger: true
    }).then(function (yes) { if (yes) close(); });
  }

  function close() {
    if (!L) return;
    // lessons that move the path on (unit, chapter test, placement) end at the learning path; review, practice,
    // cards and the mock test return to the page they were started from
    var goHome = !!L.finished && /^(unit|test|place)$/.test(L.kind), after = L.after || null;
    clearInterval(timerId);
    L = null;
    document.body.classList.remove('in-lesson');
    document.documentElement.classList.remove('in-lesson');
    G.sound.stop();
    root.hidden = true;
    setResult(null);
    root.style.height = root.style.top = ''; lastH = lastTop = 0; root.classList.remove('kb');
    root.innerHTML = '';
    document.body.style.overflow = '';
    if (G.viewport) G.viewport.heal();
    if (history.state && history.state.lesson) { closingNav = true; pendingHome = goHome; pendingAfter = after; history.back(); }
    else if (after) location.hash = after;
    else if (goHome) G.app.home();
    G.app.refresh();
  }

  var closingNav = false, pendingHome = false, pendingAfter = null;
  window.addEventListener('popstate', function () {
    if (closingNav) {
      closingNav = false;
      if (pendingAfter) { var to = pendingAfter; pendingAfter = null; pendingHome = false; location.hash = to; }
      else if (pendingHome) { pendingHome = false; G.app.home(); }
      return;
    }
    if (L) {
      history.pushState({ lesson: 1 }, '');
      askQuit();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (!L || document.querySelector('.scrim')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var inInput = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA');
    if (e.key === 'Escape') { e.preventDefault(); askQuit(); return; }
    if ((e.key === 'h' || e.key === 'H') && !inInput && !testLike() && L.kind !== 'cards') { e.preventDefault(); showTip(); return; }
    if (e.key === 'Enter') {
      if (inInput) return;
      // Enter on another focused button ("Explanation", close, a link in the result) presses that button
      var own = e.target.closest && e.target.closest('button, a');
      if (own && own.closest('.lesson-top, .foot-in, .done-wrap') && !/^(check|next|end)$/.test(own.dataset.act || '')) return;
      if (L.finished) { e.preventDefault(); close(); }
      else if (L.answered) { e.preventDefault(); next(); }
      else if (L.view && !L.view.auto && L.view.ready()) { e.preventDefault(); check(); }
      return;
    }
    if (!inInput && !L.answered && L.view && L.view.key && L.view.key(e.key)) e.preventDefault();
  });

  G.lesson = {
    start: start,
    get active() { return !!L; },
    pickForUnit: pickForUnit,
    _norm: norm, _gradeTr: gradeTranslation, _gradeCard: gradeCard, _gradeDict: gradeDictation, _eitherCase: eitherCase, _match: matchAnswer, _gapAtStart: gapAtStart, _capSentences: capitalizeSentences, _answerHTML: answerHTML, _answerText: answerText, _cur: function () { return L && L.cur && !L.finished ? L.cur.id : null; }
  };
})();
