/* Mistake types: every first wrong answer is filed under one grammar category, so the stats page can
   say "endings and case" instead of only "unit X". The category comes from the answer itself where
   possible (the wrong option against the right one, the translation grader's verdict), otherwise from
   the unit. Stored on the item as items[id].ec; older mistakes without it fall back to the unit. */
(function () {
  'use strict';
  // display order; names are i18n keys
  var CATS = ['end', 'order', 'verb', 'prep', 'conn', 'word', 'spell'];
  var NAMES = {
    end: 'Endungen und Kasus', order: 'Wortstellung', verb: 'Verbformen', prep: 'Präpositionen und Verbindungen',
    conn: 'Konnektoren', word: 'Wortwahl', spell: 'Diktat: Rechtschreibung'
  };
  // what a unit is mostly about (used when the answer does not tell)
  var UNIT = {
    'a1-praesens': 'verb', 'a1-artikel': 'end', 'a1-akkusativ': 'end', 'a1-modal': 'verb',
    'a2-dativ': 'end', 'a2-praep': 'prep', 'a2-konnektoren': 'conn', 'a2-pronomen': 'word',
    'b1-praeteritum': 'verb', 'b1-satzstellung': 'order', 'b1-nebensatz': 'order', 'b1-reflexiv': 'end',
    'b1-wechselpraep': 'prep', 'b1-adjektiv': 'end', 'b1-komparativ': 'end', 'b1-temporal': 'conn',
    'b1-relativ': 'end', 'b1-praepverben': 'prep', 'b1-zu': 'verb', 'b1-konjunktiv2': 'verb',
    'b1-passiv': 'verb', 'b1-futur': 'verb', 'b1-lassen': 'verb', 'b1-genitiv': 'end',
    'b2-satzverbindungen': 'conn', 'b2-konnektoren': 'conn', 'b2-ndeklination': 'end', 'b2-praefix': 'verb',
    'b2-k2-vergangenheit': 'verb', 'b2-vermutung': 'verb', 'b2-passiv': 'verb', 'b2-infinitiv': 'verb', 'b2-partikeln': 'word',
    'b2-k1': 'verb', 'b2-relativ': 'end', 'b2-partizip': 'end', 'b2-nominal': 'word',
    'b2-praep-genitiv': 'prep', 'b2-nvv': 'prep', 'b2-adjpraep': 'prep', 'b2-es': 'word',
    'c1-nominalstil': 'word', 'c1-partizip': 'end', 'c1-konnektoren': 'conn', 'c1-redewiedergabe': 'verb', 'c1-modalitaet': 'verb',
    'c1-grafik': 'word', 'c1-praepositionen': 'prep', 'c1-verbenpraep': 'prep', 'c1-hypothese': 'verb', 'c1-textverweise': 'word'
  };

  var CONN = /^(und|oder|aber|denn|sondern|doch|weil|da|dass|ob|obwohl|obgleich|wenn|als|nachdem|bevor|ehe|während|seit|seitdem|bis|sobald|solange|sowie|falls|sofern|indem|damit|sodass|so|um|ohne|statt|anstatt|je|desto|umso|zwar|entweder|weder|noch|sowohl|nicht|nur|sondern|deshalb|deswegen|daher|darum|trotzdem|dennoch|jedoch|allerdings|außerdem|zudem|folglich|somit|also|stattdessen|vielmehr|einerseits|andererseits|insofern|inwiefern|wie|wo|wann|warum|was|wer|wohin|woher)$/;
  var PREP = /^(an|am|ans|auf|aufs|aus|bei|beim|bis|durch|durchs|für|fürs|gegen|hinter|in|im|ins|mit|nach|neben|ohne|seit|über|übers|um|unter|unterm|von|vom|vor|vorm|zu|zum|zur|zwischen|wegen|trotz|während|statt|anstatt|aufgrund|infolge|mithilfe|angesichts|bezüglich|hinsichtlich|innerhalb|außerhalb|laut|gemäß|entsprechend|zufolge|dank|mangels|seitens|zugunsten|ab|außer|gegenüber|entlang|darauf|darüber|daran|damit|dafür|davon|dazu|dabei|darin|worauf|worüber|woran|womit|wofür|wovon|wozu)$/;
  var AUX = /^(habe|hast|hat|haben|habt|hatte|hattest|hatten|hattet|hätte|hätten|hättest|bin|bist|ist|sind|seid|sei|seien|war|warst|waren|wart|wäre|wären|wärst|werde|wirst|wird|werden|werdet|wurde|wurden|wurdest|würde|würden|würdest|worden|geworden|gewesen|gehabt|kann|kannst|können|könnt|konnte|konnten|könnte|könnten|muss|musst|müssen|müsst|musste|mussten|müsste|müssten|will|willst|wollen|wollt|wollte|wollten|soll|sollst|sollen|sollt|sollte|sollten|darf|darfst|dürfen|dürft|durfte|durften|dürfte|dürften|mag|mögen|möchte|möchten|möchtest|lässt|lassen|ließ|ließen)$/;
  var DET = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|kein|keine|keinen|keinem|keiner|keines|(mein|dein|sein|ihr|unser|euer|eur|ihr)(e|en|em|er|es)?|(dies|jen|welch|jed|manch|solch)(e|en|em|er|es)|ich|mich|mir|du|dich|dir|er|ihn|ihm|sie|es|wir|uns|ihr|euch|ihnen|sich|dessen|deren|denen)$/;

  function words(s) {
    return String(s || '').toLowerCase().replace(/[„“”"'’.,!?;:()]/g, ' ').split(/\s+/).filter(Boolean);
  }
  function stem(w) { return w.length > 3 ? w.replace(/(e|en|em|er|es|n|s)$/, '') : w; }

  // one wrong word against the right one
  function pairCat(x, y, fallback) {
    if (CONN.test(x) && CONN.test(y)) return 'conn';
    if (PREP.test(x) && PREP.test(y)) return 'prep';
    if (AUX.test(x) || AUX.test(y)) return 'verb';
    if (DET.test(x) && DET.test(y)) return 'end';
    if (/^ge/.test(x) !== /^ge/.test(y) && stem(x.replace(/^ge/, '')).slice(0, 3) === stem(y.replace(/^ge/, '')).slice(0, 3)) return 'verb';
    // same word, other ending: an adjective / article ending, or a verb form in the verb units
    if (stem(x) === stem(y) || x.indexOf(y) === 0 || y.indexOf(x) === 0) return fallback === 'verb' ? 'verb' : 'end';
    return null;
  }
  // a wrong answer (one or more words) against the right one
  function compare(given, right, fallback) {
    var A = words(given), B = words(right);
    if (!A.length || !B.length) return null;
    if (A.length === B.length && A.join(' ') !== B.join(' ') && A.slice().sort().join(' ') === B.slice().sort().join(' ')) return 'order';
    var pairs = [];
    if (A.length === B.length) A.forEach(function (w, i) { if (w !== B[i]) pairs.push([w, B[i]]); });
    else {
      // different length: compare the words only one side has
      var onlyA = A.filter(function (w) { return B.indexOf(w) < 0; }), onlyB = B.filter(function (w) { return A.indexOf(w) < 0; });
      if (onlyA.length === 1 && onlyB.length === 1) pairs.push([onlyA[0], onlyB[0]]);
      else {
        var all = onlyA.concat(onlyB);
        if (all.length && all.every(function (w) { return CONN.test(w); })) return 'conn';
        if (all.length && all.every(function (w) { return PREP.test(w); })) return 'prep';
        if (all.length && all.every(function (w) { return AUX.test(w); })) return 'verb';
        return null;
      }
    }
    var cats = pairs.map(function (p) { return pairCat(p[0], p[1], fallback); }).filter(Boolean);
    if (!cats.length) return null;
    // several differences: the most frequent kind
    var n = {};
    cats.forEach(function (c) { n[c] = (n[c] || 0) + 1; });
    return cats.sort(function (a, b) { return n[b] - n[a]; })[0];
  }
  function first(a) { return Array.isArray(a) ? a[0] : a; }

  // ex: the exercise, unit: its unit, r: the grade result, view: the question view (what was answered)
  function classify(ex, unit, r, view) {
    var fb = UNIT[unit && unit.id];
    if (ex.t === 'd') return 'spell';
    if (ex.t === 'm') return null;
    if (r && r.kind) {
      if (r.kind === 'form') return 'end';
      if (r.kind === 'order' || r.kind === 'orderWrong') return 'order';
    }
    if (!view) return null;
    if (view.tiles) return 'order';   // sentence building: all words were given, only the order was wrong
    var given = view.given ? view.given() : null;
    if (ex.t === 'c' && view.picked) return compare(view.picked(), ex.o[0], fb);
    if (ex.t === 'i' && given != null) return compare(given, first(ex.a), fb);
    if (ex.t === 'f') {
      // what kind of error the sentence had (whether or not the learner found the word)
      var bad = ex.q.split(' ')[ex.bad];
      return compare(bad, first(ex.a), fb);
    }
    if (ex.t === 'p' && given) {
      for (var k = 0; k < given.length; k++) if (!given[k].ok) return compare(given[k].v, ex.gaps[k][0], fb);
    }
    return null;
  }

  // category of an item's mistakes: the stored one, else what its unit is about
  function of(id, info, it) {
    if (it && it.ec) return it.ec;
    if (!info) return null;
    if (info.ex.t === 'd') return 'spell';
    return UNIT[info.unit.id] || 'word';
  }

  G.errors = { CATS: CATS, NAMES: NAMES, UNIT: UNIT, classify: classify, compare: compare, of: of };
})();
