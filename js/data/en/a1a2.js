/* English grammar pages for the A1 and A2 units (js/data/a1a2.js; their items carry English inline).
   Loaded only for the English interface. */
window.G = window.G || {};
G.EN = G.EN || { units: {}, items: {}, words: {} };
G.EN.unit = G.EN.unit || function (id, u, items) {
  G.EN.units[id] = u;
  for (var k in items) G.EN.items[id + ':' + k] = items[k];
};
(function () {
  function ex(de, en) { return '<div class="ex"><p lang="de">' + de + '</p>' + (en ? '<p class="zh">' + en + '</p>' : '') + '</div>'; }

  G.EN.unit('a1-praesens', {
    zh: 'Present tense: sein, haben and verb endings',
    short: 'Present tense',
    tip:
      '<h4>Regular verbs: stem + ending</h4>' +
      '<div class="tbl"><table><tr><th></th><th>wohnen</th><th>sein</th><th>haben</th></tr>' +
      '<tr><td>ich</td><td>wohn<b class="k">e</b></td><td>bin</td><td>habe</td></tr>' +
      '<tr><td>du</td><td>wohn<b class="k">st</b></td><td>bist</td><td>hast</td></tr>' +
      '<tr><td>er/sie/es</td><td>wohn<b class="k">t</b></td><td>ist</td><td>hat</td></tr>' +
      '<tr><td>wir</td><td>wohn<b class="k">en</b></td><td>sind</td><td>haben</td></tr>' +
      '<tr><td>ihr</td><td>wohn<b class="k">t</b></td><td>seid</td><td>habt</td></tr>' +
      '<tr><td>sie/Sie</td><td>wohn<b class="k">en</b></td><td>sind</td><td>haben</td></tr></table></div>' +
      '<ul><li>Stem ends in -t/-d: add -e- for du, er and ihr: <i>du arbeit<b class="k">e</b>st, er find<b class="k">e</b>t</i>.</li>' +
      '<li>Stem ends in -s/-ß/-z: du only adds -t: <i>du heißt, du tanzt</i>.</li></ul>' +
      '<h4>Vowel change (only du and er/sie/es)</h4>' +
      '<p>e → i: <i>sprechen → du sprichst, er spricht</i> (geben, nehmen, essen, treffen)<br>' +
      'e → ie: <i>sehen → du siehst, er sieht</i> (lesen)<br>' +
      'a → ä: <i>fahren → du fährst, er fährt</i> (schlafen, laufen → läuft)</p>' +
      '<h4>Word order: the verb is second</h4>' +
      ex('Ich <b class="k">wohne</b> in Wien. → Heute <b class="k">wohne</b> ich in Wien.', 'Position 1 can be the subject or anything else, such as a time') +
      '<p>W-question: question word + verb: <i>Wo <b>wohnst</b> du?</i>　Yes/no question: the verb comes first: <i><b>Wohnst</b> du in Wien?</i></p>'
  });

  G.EN.unit('a1-artikel', {
    zh: 'Gender, articles and plurals; nicht or kein',
    short: 'Articles & nouns',
    tip:
      '<h4>Three genders</h4>' +
      '<div class="tbl"><table><tr><th></th><th>definite</th><th>indefinite</th><th>negative</th></tr>' +
      '<tr><td class="nw">masculine</td><td>der Tisch</td><td>ein Tisch</td><td>kein Tisch</td></tr>' +
      '<tr><td class="nw">feminine</td><td>die Lampe</td><td>eine Lampe</td><td>keine Lampe</td></tr>' +
      '<tr><td class="nw">neuter</td><td>das Buch</td><td>ein Buch</td><td>kein Buch</td></tr>' +
      '<tr><td class="nw">plural</td><td>die Bücher</td><td>– Bücher</td><td>keine Bücher</td></tr></table></div>' +
      '<p>Learn every noun with its article. A few reliable rules:</p>' +
      '<ul><li><b>die</b>: -ung, -heit, -keit, -ion, -schaft (<i>die Zeitung, die Information</i>)</li>' +
      '<li><b>das</b>: -chen, -lein (<i>das Mädchen, das Brötchen</i>)</li>' +
      '<li><b>der</b>: days, months, seasons (<i>der Montag, der Mai</i>)</li></ul>' +
      '<h4>Plurals</h4>' +
      '<p>Every plural takes <b>die</b>. There are five endings: -e (Tag → Tage), -(e)n (Frau → Frauen), -er + umlaut (Buch → Bücher), -s (Auto → Autos), no change (Zimmer → Zimmer), sometimes with an umlaut (Stuhl → Stühle).</p>' +
      '<h4>nicht or kein</h4>' +
      '<ul><li>The noun has <b>ein</b> or no article → <b>kein</b>: <i>Ich habe kein Auto. Wir haben keine Kinder.</i></li>' +
      '<li>The noun has der/die/das, mein etc., or what you negate is not a noun → <b>nicht</b>: <i>Das ist nicht der Bus nach Köln.</i></li></ul>'
  });

  G.EN.unit('a1-akkusativ', {
    zh: 'Accusative, personal pronouns and possessives',
    short: 'Accusative',
    tip:
      '<h4>Accusative (the object): only the masculine changes</h4>' +
      '<div class="tbl"><table><tr><th></th><th>Nom.</th><th>Acc.</th></tr>' +
      '<tr><td class="nw">masculine</td><td>der / ein / kein</td><td>de<b class="k">n</b> / ein<b class="k">en</b> / kein<b class="k">en</b></td></tr>' +
      '<tr><td class="nw">feminine</td><td>die / eine / keine</td><td>die / eine / keine</td></tr>' +
      '<tr><td class="nw">neuter</td><td>das / ein / kein</td><td>das / ein / kein</td></tr>' +
      '<tr><td class="nw">plural</td><td>die / – / keine</td><td>die / – / keine</td></tr></table></div>' +
      '<p>haben, brauchen, kaufen, sehen, kennen, suchen and <b>es gibt</b> all take the accusative: <i>Ich habe <b>einen</b> Bruder. Es gibt <b>einen</b> Park.</i></p>' +
      '<h4>Personal pronouns</h4>' +
      '<div class="tbl"><table><tr><th>Nom.</th><th>Acc.</th><th>Nom.</th><th>Acc.</th></tr><tr><td>ich</td><td>mich</td><td>es</td><td>es</td></tr><tr><td>du</td><td>dich</td><td>wir</td><td>uns</td></tr><tr><td>er</td><td>ihn</td><td>ihr</td><td>euch</td></tr><tr><td>sie</td><td>sie</td><td>sie/Sie</td><td>sie/Sie</td></tr></table></div>' +
      '<h4>Possessives</h4>' +
      '<p>ich → <b>mein</b>　du → <b>dein</b>　er/es → <b>sein</b>　sie → <b>ihr</b>　wir → <b>unser</b>　ihr → <b>euer</b>　sie → <b>ihr</b>　Sie → <b>Ihr</b></p>' +
      '<p>They take the same endings as ein / kein: <i>mein Bruder → Ich besuche mein<b class="k">en</b> Bruder. meine Mutter, mein Kind, meine Eltern</i>.</p>' +
      ex('Peter sucht <b>seinen</b> Hund. Maria ruft <b>ihren</b> Vater an.', '"his" is sein, "her" is ihr: it depends on the owner')
  });

  G.EN.unit('a1-modal', {
    zh: 'Modal verbs, separable verbs and the imperative',
    short: 'Modal & separable verbs',
    tip:
      '<h4>Modal verbs</h4>' +
      '<div class="tbl"><table><tr><th></th><th>ich / er</th><th>du</th><th>ihr</th></tr><tr><td>können</td><td>kann</td><td>kannst</td><td>könnt</td></tr><tr><td>müssen</td><td>muss</td><td>musst</td><td>müsst</td></tr><tr><td>wollen</td><td>will</td><td>willst</td><td>wollt</td></tr><tr><td>dürfen</td><td>darf</td><td>darfst</td><td>dürft</td></tr><tr><td>sollen</td><td>soll</td><td>sollst</td><td>sollt</td></tr><tr><td>möchten</td><td>möchte</td><td>möchtest</td><td>möchtet</td></tr></table></div>' +
      '<p>The ich and er forms are the same and have no ending; wir, sie and Sie are the same as the infinitive. The modal is second; the other verb is an infinitive at the end:</p>' +
      ex('Ich <b>kann</b> heute nicht <b>kommen</b>.', 'I can\'t come today') +
      '<h4>Separable verbs</h4>' +
      '<p>The prefix (an, auf, aus, ein, mit, zu …) goes to the end of a main clause; with a modal verb it stays joined in the infinitive:</p>' +
      ex('Ich <b>stehe</b> um sieben Uhr <b>auf</b>. Ich <b>muss</b> früh <b>aufstehen</b>.', 'I get up at seven. I have to get up early') +
      '<h4>Imperative</h4>' +
      '<div class="tbl"><table><tr><th></th><th>kommen</th><th>nehmen</th><th>sein</th></tr>' +
      '<tr><td>du</td><td>Komm!</td><td>Nimm!</td><td>Sei!</td></tr>' +
      '<tr><td>ihr</td><td>Kommt!</td><td>Nehmt!</td><td>Seid!</td></tr>' +
      '<tr><td>Sie</td><td>Kommen Sie!</td><td>Nehmen Sie!</td><td>Seien Sie!</td></tr></table></div>' +
      '<p>du imperative: drop -st and du (an e → i change stays, a → ä does not: <i>Fahr!</i>). The prefix of a separable verb goes to the end: <i>Ruf mich an!</i></p>'
  });

  G.EN.unit('a2-dativ', {
    zh: 'Dative: articles, pronouns and dative verbs',
    short: 'Dative',
    tip:
      '<h4>Dative articles</h4>' +
      '<div class="tbl"><table><tr><th></th><th>definite</th><th>ein / mein</th></tr>' +
      '<tr><td class="nw">masculine</td><td>de<b class="k">m</b></td><td>ein<b class="k">em</b></td></tr>' +
      '<tr><td class="nw">feminine</td><td>de<b class="k">r</b></td><td>ein<b class="k">er</b></td></tr>' +
      '<tr><td class="nw">neuter</td><td>de<b class="k">m</b></td><td>ein<b class="k">em</b></td></tr>' +
      '<tr><td class="nw">plural</td><td>de<b class="k">n</b> …<b class="k">n</b></td><td>mein<b class="k">en</b> …<b class="k">n</b></td></tr></table></div>' +
      '<p>Plural nouns also add -n: <i>den Kinder<b class="k">n</b></i> (not after -s or -n: <i>den Autos</i>).</p>' +
      '<h4>Personal pronouns</h4>' +
      '<div class="tbl"><table><tr><th>Nom.</th><th>Dat.</th><th>Nom.</th><th>Dat.</th></tr><tr><td>ich</td><td>mir</td><td>es</td><td>ihm</td></tr><tr><td>du</td><td>dir</td><td>wir</td><td>uns</td></tr><tr><td>er</td><td>ihm</td><td>ihr</td><td>euch</td></tr><tr><td>sie</td><td>ihr</td><td>sie/Sie</td><td>ihnen/Ihnen</td></tr></table></div>' +
      '<h4>Verbs that take the dative</h4>' +
      '<p><b>helfen, danken, gefallen, gehören, schmecken, passen, antworten, gratulieren</b>: <i>Ich helfe <b>dir</b>. Das gefällt <b>mir</b>.</i></p>' +
      '<h4>Person + thing</h4>' +
      ex('Ich gebe <b>dem Kind</b> einen Apfel. Ich schenke <b>meiner Mutter</b> Blumen.', 'to whom (dative) + what (accusative): geben, schenken, zeigen, bringen')
  });

  G.EN.unit('a2-praep', {
    zh: 'Prepositions: accusative, dative, time and place',
    short: 'Prepositions',
    tip:
      '<h4>Always accusative</h4>' +
      '<p><b>durch, für, gegen, ohne, um</b>: <i>für meinen Vater, ohne den Hund</i></p>' +
      '<h4>Always dative</h4>' +
      '<p><b>aus, bei, mit, nach, seit, von, zu</b>: <i>mit dem Bus, seit einem Jahr, zu der → zur Post</i></p>' +
      '<p>Short forms: zu dem → <b>zum</b> · zu der → <b>zur</b> · bei dem → <b>beim</b> · von dem → <b>vom</b></p>' +
      '<h4>Time</h4>' +
      '<div class="tbl"><table><tr><th>um</th><td>clock times</td><td>um 9 Uhr</td></tr>' +
      '<tr><th>am</th><td>days, the weekend, parts of the day</td><td>am Montag, am Wochenende, am Abend</td></tr>' +
      '<tr><th>im</th><td>months, seasons</td><td>im Juli, im Sommer</td></tr>' +
      '<tr><th>seit</th><td>from the past until now</td><td>seit zwei Jahren</td></tr></table></div>' +
      '<h4>Where to</h4>' +
      '<ul><li><b>nach</b>: towns, countries without an article, home: <i>nach Berlin, nach Italien, nach Hause</i></li>' +
      '<li><b>zu</b>: people, places and institutions: <i>zum Arzt, zu meiner Oma, zur Post</i></li>' +
      '<li><b>aus</b> where you come from, <b>bei</b> at someone\'s: <i>aus der Türkei, bei Siemens, bei meiner Tante</i></li></ul>' +
      '<p>Two-way prepositions (in, an, auf …) are in B1.1 "Wechselpräpositionen".</p>'
  });

  G.EN.unit('a2-konnektoren', {
    zh: 'Linking two main clauses: does the word order change?',
    short: 'Linking sentences',
    tip:
      '<h4>No position: und, aber, oder, denn, sondern</h4>' +
      '<p>These five stand between the two sentences and don\'t count as position 1; subject + verb follow as usual:</p>' +
      ex('Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.', 'I\'m staying at home because I\'m ill') +
      '<p><b>sondern</b> only follows a negative (nicht / kein): <i>Das ist kein Tee, sondern Kaffee.</i></p>' +
      '<h4>Position 1: deshalb, trotzdem, dann</h4>' +
      '<p>These words are position 1 themselves, so the verb follows directly and the subject comes after it:</p>' +
      ex('Ich bin krank, <b>deshalb bleibe</b> ich zu Hause.', 'I\'m ill, so I\'m staying at home') +
      ex('Ich bin krank, <b>trotzdem gehe</b> ich zur Arbeit.', 'I\'m ill, but I\'m going to work anyway') +
      '<div class="tbl"><table><tr><th>meaning</th><th>no position</th><th>position 1</th><th>clause (B1.1)</th></tr>' +
      '<tr><td>reason</td><td>denn</td><td>–</td><td>weil</td></tr>' +
      '<tr><td>result</td><td>–</td><td>deshalb</td><td>–</td></tr>' +
      '<tr><td>concession</td><td>aber</td><td>trotzdem</td><td>obwohl</td></tr></table></div>'
  });

  G.EN.unit('a2-pronomen', {
    zh: 'man, jemand, nichts and the question words welch- / was für ein',
    short: 'man, jemand, welch-',
    tip:
      '<h4>man: people in general</h4>' +
      '<p>The verb is singular, as with er: <i>In Österreich <b>spricht</b> man Deutsch. Hier <b>darf</b> man nicht parken.</i></p>' +
      '<h4>People and things</h4>' +
      '<div class="tbl"><table><tr><th></th><th>some</th><th>none</th><th>all</th></tr>' +
      '<tr><td>people</td><td>jemand</td><td>niemand</td><td>alle (plural)</td></tr>' +
      '<tr><td>things</td><td>etwas</td><td>nichts</td><td>alles</td></tr></table></div>' +
      '<p>jemand, niemand, etwas, nichts and alles take a singular verb; <b>alle</b> takes the plural: <i>Alle <b>sprechen</b> Deutsch.</i></p>' +
      '<h4>welch-: which one</h4>' +
      '<p>Same endings as der / die / das: <i>welch<b class="k">er</b> Bus, welch<b class="k">e</b> Jacke, welch<b class="k">es</b> Buch, welch<b class="k">en</b> Film (accusative)</i>.</p>' +
      '<h4>was für ein: what kind of</h4>' +
      '<p>The case of ein comes from the sentence, not from für: <i>Was für <b>ein</b> Auto hast du? Was für <b>einen</b> Film siehst du?</i></p>'
  });
})();
