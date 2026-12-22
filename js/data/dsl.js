/* Compact exercise format, one exercise per line:
     c <sentence with ___> | <correct> | <wrong> | <wrong> | <wrong> # <explanation>
     i <sentence with ___> | <answer>;<other accepted answer> | <hint> # <explanation>
     o <Chinese meaning> | <German sentence> | <alternative order>;<…> # <explanation>
     m <prompt> | left=right;left=right;… # <explanation>
     u {<task>} <sentence to rewrite> | <rewritten>;<other accepted version> | <Chinese meaning> # <explanation>
     p <text with gaps ___{hint}> | <gap 1>;<other accepted> / <gap 2> / … | <Chinese meaning> | <English meaning> # <explanation>
     f <sentence with one [wrong] word> | <correction>;<other accepted> | <Chinese meaning> | <English meaning> # <explanation>
   An optional {prompt} right after the type letter replaces the default instruction.
   Lines starting with // are comments. */
(function () {
  'use strict';
  window.G = window.G || {};
  var U = window.GRAMMATIK_UNITS = window.GRAMMATIK_UNITS || [];
  var X = window.GRAMMATIK_EXTEND = window.GRAMMATIK_EXTEND || [];

  function parse(text) {
    var out = [];
    text.split('\n').forEach(function (raw) {
      var line = raw.trim();
      if (!line || line.indexOf('//') === 0) return;
      var t = line.charAt(0), rest = line.slice(2).trim(), e = '', p = null;
      var k = rest.search(/ #( |$)/);
      if (k >= 0) { e = rest.slice(k + 2).trim(); rest = rest.slice(0, k); }
      if (rest.charAt(0) === '{') {
        var close = rest.indexOf('}');
        p = rest.slice(1, close).trim();
        rest = rest.slice(close + 1).trim();
      }
      var f = rest.split(' | ').map(function (s) { return s.trim(); });
      var ex;
      if (t === 'c') ex = { t: 'c', q: f[0], o: f.slice(1) };
      else if (t === 'i') {
        var a = f[1].split(';').map(function (s) { return s.trim(); });
        ex = { t: 'i', q: f[0], a: a.length > 1 ? a : a[0], h: f[2] || null };
      }
      else if (t === 'o') {
        ex = { t: 'o', zh: f[0], a: f[1] };
        if (f[2]) ex.alt = f[2].split(';').map(function (s) { return s.trim(); });
      }
      else if (t === 'm') {
        ex = { t: 'm', p: p || f[0], pairs: f[1].split(';').map(function (s) {
          var j = s.indexOf('=');
          return [s.slice(0, j).trim(), s.slice(j + 1).trim()];
        }) };
        p = null;
      }
      else if (t === 'u') {
        ex = { t: 'u', q: f[0], a: '' };
        var ua = f[1].split(';').map(function (s) { return s.trim(); });
        ex.a = ua[0];
        if (ua.length > 1) ex.alt = ua.slice(1);
        if (f[2]) ex.zh = f[2];
      }
      else if (t === 'p') {
        // short text with several gaps; hints in {…} right after a gap
        var hints = [];
        var pq = f[0].replace(/___(\{([^}]*)\})?/g, function (m0, m1, h) { hints.push(h || ''); return '___'; });
        var gaps = f[1].split(' / ').map(function (g) { return g.split(';').map(function (s) { return s.trim(); }); });
        if (gaps.length !== hints.length) throw new Error('Gap count: ' + line);
        ex = { t: 'p', q: pq, gaps: gaps, a: gaps.map(function (g) { return g[0]; }).join(' / ') };
        if (hints.some(Boolean)) ex.hints = hints;
        if (f[2]) ex.zh = f[2];
        if (f[3]) ex.enZh = f[3];
      }
      else if (t === 'f') {
        // find the error: the bracketed word is wrong; q keeps it (without brackets), bad is its word index
        var words = f[0].split(/\s+/), bad = -1;
        words = words.map(function (w, i) { if (w.indexOf('[') >= 0) { bad = i; return w.replace(/[\[\]]/g, ''); } return w; });
        if (bad < 0) throw new Error('No [wrong word]: ' + line);
        var fa = f[1].split(';').map(function (s) { return s.trim(); });
        ex = { t: 'f', q: words.join(' '), bad: bad, a: fa.length > 1 ? fa : fa[0] };
        if (f[2]) ex.zh = f[2];
        if (f[3]) ex.enZh = f[3];
      }
      else throw new Error('Unknown exercise line: ' + line);
      if (p) ex.p = p;
      ex.e = e;
      out.push(ex);
    });
    return out;
  }

  // Lines with the English written next to the Chinese (as in a1a2.js / topics.js):
  //   c, i: … # <zh explanation> ~ <en explanation> ~ <zh meaning> ~ <en meaning>
  //   c adds: ! <why wrong 1> | <2> | <3> ! <the same in English>;  o: … # <zh> ~ <en> ~ <English prompt>
  //   m: # <zh> ~ <en>;  f, p: meanings in the | fields, # <zh> ~ <en>
  function parseEn(text) {
    var list = parse(text);
    list.forEach(function (x) {
      var w = x.e.split(' ! ');
      x.e = w[0];
      if (w.length === 3) {
        G.WHY = G.WHY || {};
        G.WHY[x.q + '|' + x.o[0]] = w[1].split(' | ');
        x.enW = w[2].split(' | ');
      }
      var p = x.e.split(' ~ ').map(function (s) { return s.trim(); });
      x.e = p[0];
      x.en = { e: p[1] };
      if (x.t === 'o') { x.en.zh = p[2]; x.en.s = p[2]; }
      else if (x.t === 'f' || x.t === 'p') { x.en.zh = x.enZh; x.en.s = x.enZh; }
      else if (x.t !== 'm') { x.zh = p[2]; x.en.zh = p[3]; x.en.s = p[3]; }
      if (x.enW) { x.en.w = x.enW; delete x.enW; }
      delete x.enZh;
    });
    return list;
  }

  G.dsl = {
    parseEn: parseEn,
    // questions added to a unit later: more is set so they don't change how many lessons the unit needs (G.need)
    more: function (id, text) { X.push({ id: id, ex: parseEn(text).map(function (x) { x.more = 1; return x; }) }); },
    parse: parse,
    unit: function (u, text) { if (text) u.ex = parse(text); U.push(u); },
    extend: function (id, text) { X.push({ id: id, ex: parse(text) }); },
    ex: function (de, zh) { return '<div class="ex"><p lang="de">' + de + '</p>' + (zh ? '<p class="zh">' + zh + '</p>' : '') + '</div>'; }
  };
})();
