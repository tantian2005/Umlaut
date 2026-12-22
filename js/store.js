/* Persistent progress (localStorage) */
(function () {
  'use strict';
  var KEY = 'grammatik.v1';
  var DAY = 86400000;
  // mistakes: Leitner box -> next interval (box 0 = not a mistake / fixed)
  var INTERVALS = [0, 0, DAY, 3 * DAY, 7 * DAY, 16 * DAY];
  // items already answered correctly come back to keep them in memory: step k -> next interval.
  // k = 0: not scheduled; after the last step the item counts as learned (k = KNOWN.length, no more reviews)
  var KNOWN = [0, 3 * DAY, 10 * DAY, 30 * DAY, 90 * DAY];
  var KNOWN_PER_DAY = 20;
  var LESSONS_PER_UNIT = 3;
  // streak freeze: earned every 7 days in a row, at most 2 kept
  var FREEZE_EVERY = 7, FREEZE_MAX = 2;

  function blank() {
    return {
      v: 1,
      xp: 0,
      days: {},          // 'YYYY-MM-DD' -> xp
      streak: { count: 0, last: null, best: 0, freeze: 0, frozen: [] },  // frozen: days covered by a freeze
      units: {},         // unitId -> { lessons, perfect }
      tests: {},         // chapter -> best score %
      words: {},         // vocabulary lemma -> times met in an answered exercise
      items: {},         // itemId -> { c, w, box, due, last, k, kd }  (k/kd: memory review step and due time)
      review: { day: null, n: 0 },  // memory reviews done today (daily cap)
      placed: false,     // placement test taken
      mock: [],          // TestDaF mock tests: { d: day, s: score %, ms }, the last 20
      totals: { answered: 0, correct: 0, lessons: 0, ms: 0 },
      settings: {
        goal: 20, hard: false, sound: true, tts: true, autoSpeak: true, haptic: true, reviewBadge: true, theme: 'auto',
        lang: /^zh/i.test((navigator.languages && navigator.languages[0]) || navigator.language || '') ? 'zh' : 'en'
      }
    };
  }

  function dayKey(d) {
    d = d || new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }
  function shiftDay(key, n) {
    var p = key.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dayKey(d);
  }

  function keyTime(key) { var p = key.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).getTime(); }
  // whole days strictly between two day keys (yesterday -> today: 0)
  function missedDays(from, to) {
    if (!from) return 0;
    return Math.max(0, Math.round((keyTime(to) - keyTime(from)) / DAY) - 1);
  }

  // the last study day is tomorrow: a flight west (Shanghai → Berlin) went back one day. That day is already counted.
  function ahead(last, today) { return !!last && last === shiftDay(today, 1); }

  function merge(base, saved) {
    for (var k in saved) {
      if (!Object.prototype.hasOwnProperty.call(saved, k)) continue;
      var v = saved[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object') {
        if (k === 'days' || k === 'units' || k === 'items' || k === 'tests' || k === 'words' || k === 'review') base[k] = v;
        else merge(base[k], v);
      } else {
        base[k] = v;
      }
    }
    return base;
  }

  // progress from before memory reviews: items answered correctly get their first review 3 days after
  // they were last answered (the daily cap spreads a large backlog over several days)
  function upgrade(st) {
    for (var id in st.items) {
      var it = st.items[id];
      if (it.k != null) continue;
      if (it.box === 0 && it.c > 0) { it.k = 1; it.kd = (it.last || Date.now()) + KNOWN[1]; }
      else { it.k = 0; it.kd = 0; }
    }
    return st;
  }

  function max(a, b) { return Math.max(a || 0, b || 0); }
  function maxMap(a, b) {
    var out = {}, k;
    for (k in a) out[k] = a[k];
    for (k in b) out[k] = max(out[k], b[k]);
    return out;
  }
  // a = this device, b = the file. Settings stay this device's (theme, language, voice are per device).
  // Per-day XP, unit lessons, test scores, word counts: the larger value (the same file twice adds nothing).
  // Each item: the record answered last (its review schedule), with the larger right/wrong counts.
  // Totals: the larger of the two (studying on both devices is undercounted, never double-counted).
  // Streak: recounted from the merged study days, frozen days bridge gaps.
  function combine(a, b) {
    var o = blank(), k;
    o.settings = a.settings;
    o.days = maxMap(a.days, b.days);
    o.xp = (a.xp || 0);
    for (k in b.days) o.xp += Math.max(0, (b.days[k] || 0) - (a.days[k] || 0));
    o.tests = maxMap(a.tests, b.tests);
    o.words = maxMap(a.words, b.words);
    for (k in a.units) o.units[k] = { lessons: a.units[k].lessons || 0, perfect: a.units[k].perfect || 0 };
    for (k in b.units) {
      var u = o.units[k] || (o.units[k] = { lessons: 0, perfect: 0 });
      u.lessons = max(u.lessons, b.units[k].lessons); u.perfect = max(u.perfect, b.units[k].perfect);
    }
    for (k in a.items) o.items[k] = a.items[k];
    for (k in b.items) {
      var x = o.items[k], y = b.items[k];
      if (!x) { o.items[k] = y; continue; }
      var later = (y.last || 0) > (x.last || 0) ? y : x, it = {};
      for (var f in later) it[f] = later[f];
      it.c = max(x.c, y.c); it.w = max(x.w, y.w);
      o.items[k] = it;
    }
    var ra = a.review || {}, rb = b.review || {};
    o.review = ra.day === rb.day ? { day: ra.day, n: max(ra.n, rb.n) } : ((ra.day || '') > (rb.day || '') ? ra : rb);
    o.placed = !!(a.placed || b.placed);
    var seen = {};
    o.mock = (a.mock || []).concat(b.mock || []).filter(function (r) {
      var id = r.d + '|' + r.s + '|' + r.ms; if (seen[id]) return false; seen[id] = true; return true;
    }).sort(function (p, q) { return p.d < q.d ? -1 : p.d > q.d ? 1 : 0; }).slice(-20);
    for (k in o.totals) o.totals[k] = max(a.totals[k], b.totals[k]);
    // streak
    var sa = a.streak || {}, sb = b.streak || {}, s = o.streak;
    var newer = (sb.last || '') > (sa.last || '') ? sb : sa;
    var fr = {};
    (sa.frozen || []).concat(sb.frozen || []).forEach(function (d) { fr[d] = true; });
    s.frozen = Object.keys(fr).sort().slice(-30);
    s.last = newer.last || null;
    var run = 0;
    if (s.last) {
      for (var d = s.last; o.days[d] != null || fr[d]; d = shiftDay(d, -1)) if (o.days[d] != null) run++;
    }
    var same = sa.last === sb.last ? max(sa.count, sb.count) : (newer.count || 0);
    s.count = Math.max(run, same);
    s.freeze = sa.last === sb.last ? max(sa.freeze, sb.freeze) : (newer.freeze || 0);
    s.best = Math.max(max(sa.best, sb.best), s.count);
    return o;
  }

  // Progress from outside (file, QR code, link): only the known fields, each with its type, so nothing in it
  // can reach the page as HTML. New fields of the state must be added here too.
  var TEXT = /^[^<>&"`]{1,120}$/, DATE = /^\d{4}-\d\d-\d\d$/;
  function num(x) { return typeof x === 'number' && isFinite(x) && x > 0 ? x : 0; }
  function obj(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; }
  function mapOf(m, key, f) {
    var out = {};
    m = obj(m);
    Object.keys(m).forEach(function (k) { if (k !== '__proto__' && key.test(k)) out[k] = f(m[k]); });
    return out;
  }
  function parseImport(text) {
    var d = JSON.parse(text);
    if (!d || typeof d !== 'object' || !d.settings || !d.totals) throw new Error('format');
    var o = blank(), k, s = obj(d.streak), r = obj(d.review), set = obj(d.settings);
    o.xp = num(d.xp);
    o.days = mapOf(d.days, DATE, num);
    o.streak = {
      count: num(s.count), last: DATE.test(s.last) ? s.last : null, best: num(s.best), freeze: Math.min(FREEZE_MAX, num(s.freeze)),
      frozen: (Array.isArray(s.frozen) ? s.frozen : []).filter(function (x) { return typeof x === 'string' && DATE.test(x); })
    };
    o.units = mapOf(d.units, TEXT, function (u) { u = obj(u); return { lessons: num(u.lessons), perfect: num(u.perfect) }; });
    o.tests = mapOf(d.tests, TEXT, num);
    o.words = mapOf(d.words, TEXT, num);
    o.items = mapOf(d.items, TEXT, function (x) {
      x = obj(x);
      var it = { c: num(x.c), w: num(x.w), box: Math.min(INTERVALS.length - 1, num(x.box)), due: num(x.due), last: num(x.last) };
      if (x.k != null) { it.k = num(x.k); it.kd = num(x.kd); }
      if (typeof x.ec === 'string' && /^[a-z]+$/.test(x.ec)) it.ec = x.ec;
      return it;
    });
    o.review = { day: DATE.test(r.day) ? r.day : null, n: num(r.n) };
    o.placed = d.placed === true;
    o.mock = (Array.isArray(d.mock) ? d.mock : []).map(obj).filter(function (m) { return typeof m.d === 'string' && DATE.test(m.d); })
      .map(function (m) { return { d: m.d, s: Math.min(100, num(m.s)), ms: num(m.ms) }; }).slice(-20);
    for (k in o.totals) o.totals[k] = num(obj(d.totals)[k]);
    for (k in o.settings) if (typeof set[k] === typeof o.settings[k]) o.settings[k] = set[k];
    if (!/^(auto|light|dark)$/.test(o.settings.theme)) o.settings.theme = 'auto';
    if (!/^(zh|en)$/.test(o.settings.lang)) o.settings.lang = blank().settings.lang;
    o.settings.goal = num(o.settings.goal) || 20;
    if (typeof set.lastUnit === 'string' && TEXT.test(set.lastUnit)) o.settings.lastUnit = set.lastUnit;
    if (set.placeAsked === true) o.settings.placeAsked = true;
    if (set.onboard != null) o.settings.onboard = num(set.onboard);
    return upgrade(o);
  }

  var state = blank();
  // Two tabs share one storage. seen: the stored text this tab last read or wrote; mine: this tab's state at that moment.
  var seen = null, mine;
  function load(raw) {
    var d = JSON.parse(raw);
    if (!d || typeof d !== 'object') throw new Error('format');
    state = upgrade(merge(blank(), d)); seen = raw; mine = JSON.stringify(state);
  }
  // broken: the stored progress cannot be read; the text is kept under another key before anything replaces it
  var raw = null, broken = false;
  try { raw = localStorage.getItem(KEY); } catch (e) { /* storage unavailable: run in-memory */ }
  if (raw) {
    try { load(raw); } catch (e) {
      broken = true;
      try { localStorage.setItem(KEY + '.broken', raw); } catch (e2) {}
    }
  }
  if (mine == null) mine = JSON.stringify(state);

  var saveTimer = null, tellFail = true, onFail = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 50);
  }
  // Nothing changed here: nothing is written, so a tab opened earlier cannot put its old progress over newer
  // progress. Changed here and in another tab: both are merged. over: replace what is stored (import, reset).
  function flush(over) {
    clearTimeout(saveTimer);
    try {
      var json = JSON.stringify(state);
      if (over !== true) {
        if (json === mine) return;
        var now = localStorage.getItem(KEY);
        if (now && now !== seen) {
          try { state = combine(state, upgrade(merge(blank(), JSON.parse(now)))); json = JSON.stringify(state); } catch (e) {}
        }
      }
      localStorage.setItem(KEY, json);
      seen = mine = json;
    } catch (e) {
      // not stored (storage full or blocked): say so, at first and again after each lesson
      if (tellFail && onFail) { tellFail = false; onFail(); }
    }
  }
  window.addEventListener('pagehide', flush);
  // another tab has saved: take its progress over
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY || !e.newValue || e.newValue === seen) return;
    if (JSON.stringify(state) !== mine) flush();
    else { try { load(e.newValue); } catch (err) { return; } }
    if (G.app && G.app.changed) G.app.changed();
  });

  var listeners = [];
  function emit() { listeners.forEach(function (f) { f(state); }); }

  var S = {
    LESSONS_PER_UNIT: LESSONS_PER_UNIT,
    PASS: 80,
    testScore: function (lv) { return state.tests[lv] || 0; },
    get state() { return state; },
    dayKey: dayKey,
    shiftDay: shiftDay,
    on: function (f) { listeners.push(f); },
    save: function () { save(); emit(); },

    todayXP: function () { return state.days[dayKey()] || 0; },

    // a streak survives missed days while there are enough freezes for them (used at the next lesson)
    streak: function () {
      var s = state.streak, t = dayKey();
      if (s.last === t || s.last === shiftDay(t, -1) || ahead(s.last, t)) return s.count;
      var miss = missedDays(s.last, t);
      return miss > 0 && miss <= (s.freeze || 0) ? s.count : 0;
    },
    freezes: function () { return state.streak.freeze || 0; },
    FREEZE_EVERY: FREEZE_EVERY, FREEZE_MAX: FREEZE_MAX,
    streakActiveToday: function () { var t = dayKey(); return state.streak.last === t || ahead(state.streak.last, t); },

    unit: function (id) {
      return state.units[id] || { lessons: 0, perfect: 0 };
    },

    item: function (id) { return state.items[id]; },

    markItem: function (id, correct) {
      var it = state.items[id] || (state.items[id] = { c: 0, w: 0, box: 0, due: 0, last: 0, k: 0, kd: 0 });
      var now = Date.now();
      it.last = now;
      if (correct) {
        it.c++;
        if (it.box > 0) {
          it.box++;
          // a fixed mistake joins the memory reviews one step in
          if (it.box >= INTERVALS.length) { it.box = 0; it.due = 0; it.k = 2; it.kd = now + KNOWN[2]; }
          else it.due = now + INTERVALS[it.box];
        } else if (!it.k) {
          it.k = 1; it.kd = now + KNOWN[1];
        } else if (it.k < KNOWN.length) {
          if (it.kd <= now) {
            // a due memory review: next step (counts against today's cap; word cards have their own sessions)
            var t = dayKey();
            if (state.review.day !== t) { state.review.day = t; state.review.n = 0; }
            if (id.indexOf('w:') !== 0) state.review.n++;
            it.k++;
            it.kd = it.k < KNOWN.length ? now + KNOWN[it.k] : 0;
          } else {
            // answered again before it was due (in a lesson): same step, clock restarts
            it.kd = now + KNOWN[it.k];
          }
        }
      } else {
        it.w++;
        it.box = 1;
        it.due = now;
        it.k = 0; it.kd = 0;
      }
      state.totals.answered++;
      if (correct) state.totals.correct++;
    },

    restoreItem: function (id, json) {
      var it = json ? JSON.parse(json) : null;
      if (it) state.items[id] = it; else delete state.items[id];
      state.totals.answered = Math.max(0, state.totals.answered - 1);
    },

    dueIds: function (validIds) {
      var now = Date.now(), out = [];
      for (var id in state.items) {
        var it = state.items[id];
        if (it.box > 0 && it.due <= now && (!validIds || validIds[id])) out.push(id);
      }
      out.sort(function (a, b) { return state.items[a].due - state.items[b].due; });
      return out;
    },

    // items answered correctly earlier that are due again, oldest first, at most what today's cap leaves
    // (filter: optional function(id) -> bool, e.g. to leave out matching or dictation)
    knownDueIds: function (filter) {
      var now = Date.now(), out = [];
      for (var id in state.items) {
        var it = state.items[id];
        if (it.box === 0 && it.k > 0 && it.k < KNOWN.length && it.kd <= now && (!filter || filter(id))) out.push(id);
      }
      out.sort(function (a, b) { return state.items[a].kd - state.items[b].kd; });
      var done = state.review.day === dayKey() ? state.review.n : 0;
      return out.slice(0, Math.max(0, KNOWN_PER_DAY - done));
    },
    learned: function (id) { var it = state.items[id]; return !!it && it.box === 0 && it.k >= KNOWN.length; },
    KNOWN_STEPS: KNOWN.length,

    weakIds: function (validIds) {
      var out = [];
      for (var id in state.items) {
        var it = state.items[id];
        if (it.box > 0 && (!validIds || validIds[id])) out.push(id);
      }
      return out;
    },

    finishLesson: function (r) {
      // r: { unitId, xp, perfect, ms, kind }
      tellFail = true;
      var t = dayKey();
      state.xp += r.xp;
      state.days[t] = (state.days[t] || 0) + r.xp;
      state.totals.lessons++;
      state.totals.ms += r.ms || 0;
      var extended = false;
      var s = state.streak;
      if (s.last > shiftDay(t, 1)) s.last = t;   // the clock had been wrong: keep the count, go on from today
      if (s.last !== t && !ahead(s.last, t)) {
        var miss = s.last ? missedDays(s.last, t) : 0;
        if (s.last === shiftDay(t, -1)) s.count++;
        else if (miss > 0 && miss <= (s.freeze || 0)) {
          // freezes cover the missed days (they keep the streak but do not count as study days)
          s.freeze -= miss;
          s.frozen = (s.frozen || []).concat(Array.apply(null, Array(miss)).map(function (_, i) { return shiftDay(s.last, i + 1); })).slice(-30);
          s.count++;
        } else s.count = 1;
        s.last = t;
        extended = true;
        if (s.count > (s.best || 0)) s.best = s.count;
        // every 7 days in a row earn a freeze (at most 2 kept)
        if (s.count % FREEZE_EVERY === 0) s.freeze = Math.min(FREEZE_MAX, (s.freeze || 0) + 1);
      }
      if (r.kind === 'test' && r.level) {
        state.tests[r.level] = Math.max(state.tests[r.level] || 0, r.score || 0);
      }
      if (r.unitId && r.kind === 'unit') {
        var u = state.units[r.unitId] || (state.units[r.unitId] = { lessons: 0, perfect: 0 });
        u.lessons++;
        if (r.perfect) u.perfect++;
      }
      save(); emit();
      return { extended: extended, streak: s.count };
    },

    // placement test: mark units as done (lessons raised to what the unit needs; never lowered)
    placeUnits: function (need) {
      for (var id in need) {
        var u = state.units[id] || (state.units[id] = { lessons: 0, perfect: 0 });
        if (u.lessons < need[id]) u.lessons = need[id];
      }
      state.placed = true;
      save(); emit();
    },

    addMock: function (r) {
      state.mock = (state.mock || []).concat([r]).slice(-20);
      save(); emit();
    },

    markWords: function (ids) {
      ids.forEach(function (id) { state.words[id] = (state.words[id] || 0) + 1; });
      save();
    },

    set: function (key, val) {
      state.settings[key] = val;
      save(); emit();
    },

    flush: flush,
    onSaveError: function (f) { onFail = f; },
    get broken() { return broken; },
    exportJSON: function () { return JSON.stringify(state, null, 1); },
    importJSON: function (text) {
      state = parseImport(text);
      flush(true); emit();
    },
    // merge another device's export into this progress (never loses either side; importing the same file twice changes nothing)
    mergeJSON: function (text) {
      state = upgrade(combine(state, parseImport(text)));
      flush(); emit();
    },
    reset: function () {
      var keep = state.settings;
      delete keep.lastUnit;
      delete keep.placeAsked;
      delete keep.onboard;
      state = blank();
      state.settings = keep;
      flush(true); emit();
    }
  };

  window.G = window.G || {};
  window.G.store = S;
})();
