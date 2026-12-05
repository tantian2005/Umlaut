/* Short texts with several gaps (p), close to the grammar part of an exam.
     p <text; each gap ___{hint}> | <gap 1>;<other accepted> / <gap 2> / … | <Chinese meaning> | <English meaning> # <Chinese explanation> ~ <English explanation>
   {hint} is optional (base form shown after the gap). English goes to G.EN through ex.en (app.js).
   Written for this app; no real sources are quoted. */
(function () {
  'use strict';
  var X = window.GRAMMATIK_EXTEND = window.GRAMMATIK_EXTEND || [];
  function add(id, text) {
    var list = G.dsl.parse(text);
    list.forEach(function (ex) {
      var k = ex.e.indexOf(' ~ ');
      ex.en = { e: ex.e.slice(k + 3).trim(), zh: ex.enZh, s: ex.enZh };
      ex.e = ex.e.slice(0, k).trim();
      delete ex.enZh;
    });
    X.push({ id: id, ex: list });
  }

  add('b1-praeteritum', `
p Letzten Sommer ___{fahren} ich zum ersten Mal allein nach Hamburg. Am ersten Abend ___{regnen} es stark, deshalb ___{bleiben} ich im Hotel. Am nächsten Morgen ___{scheinen} aber die Sonne. Ich ___{gehen} zum Hafen und ___{machen} eine Bootsfahrt. | fuhr / regnete / blieb / schien / ging / machte | 去年夏天我第一次独自去了汉堡。第一天晚上雨下得很大，所以我待在酒店里。不过第二天早上出了太阳。我去了港口，坐船游览了一圈。 | Last summer I went to Hamburg on my own for the first time. On the first evening it rained heavily, so I stayed in the hotel. But the next morning the sun was shining. I went to the harbour and took a boat trip. # 书面叙述过去的事用过去时。fahren、bleiben、scheinen、gehen 是不规则动词（fuhr, blieb, schien, ging），regnen、machen 规则变化加 -te。 ~ Written narration of past events uses the Präteritum. fahren, bleiben, scheinen and gehen are irregular (fuhr, blieb, schien, ging); regnen and machen are regular and add -te.
`);
  add('b1-adjektiv', `
p Wir suchen für unsere ___{klein} Familie eine ___{hell} Wohnung mit einem ___{groß} Balkon. Sie sollte in einem ___{ruhig} Viertel liegen. Ein ___{alt} Haus ist für uns kein Problem. | kleine / helle / großen / ruhigen / altes | 我们为我们的小家庭找一套明亮的、带大阳台的公寓。它应该在一个安静的街区。老房子对我们来说没问题。 | We are looking for a bright flat with a big balcony for our small family. It should be in a quiet neighbourhood. An old house is no problem for us. # für + 第四格阴性 unsere kleine Familie；eine helle Wohnung（阴性第四格）；mit + 第三格 einem großen Balkon；in + 第三格（位置）einem ruhigen Viertel；ein altes Haus（中性第一格，冠词没有词尾，形容词带 -es）。 ~ für + accusative feminine: unsere kleine Familie; eine helle Wohnung (feminine accusative); mit + dative: einem großen Balkon; in + dative (position): einem ruhigen Viertel; ein altes Haus (neuter nominative: the article has no ending, so the adjective takes -es).
`);
  add('b2-satzverbindungen', `
p Viele Studierende arbeiten neben dem Studium, ___ das BAföG oft nicht reicht. ___ sie dadurch Geld verdienen, haben sie weniger Zeit zum Lernen. ___ dauert das Studium bei vielen länger. Je mehr Stunden man arbeitet, ___ schwieriger wird es, die Prüfungen rechtzeitig zu bestehen. | weil;da / Obwohl;Zwar / Deshalb;Daher;Deswegen;Folglich / desto;umso | 很多大学生边上学边打工，因为助学金往往不够。虽然他们因此能挣到钱，但学习时间变少了。所以很多人的学业时间拖长了。打工时间越多，按时通过考试就越难。 | Many students work alongside their studies because BAföG is often not enough. Although they earn money this way, they have less time to study. As a result, many take longer to finish their degree. The more hours you work, the harder it becomes to pass the exams on time. # 第一空是原因从句（动词在末尾）：weil / da；第二空是让步：Obwohl；第三空后面是主句语序、表示结果：Deshalb / Daher；je … desto / umso 是固定搭配。 ~ Gap 1 is a reason clause (verb at the end): weil / da. Gap 2 is a concession: Obwohl. Gap 3 is followed by main-clause order and expresses a result: Deshalb / Daher. je … desto / umso is a fixed pair.
`);
  add('b2-passiv', `
p In unserer Stadt ___ seit Januar ein neues Radwegenetz gebaut. Bis jetzt ___ schon zwölf Kilometer fertiggestellt. Die Kosten ___ zum größten Teil vom Land übernommen. Nächstes Jahr soll das Netz um weitere zehn Kilometer erweitert ___. | wird / wurden;sind / werden / werden | 从一月起，我们市正在修建新的自行车道网。到目前为止已经完工十二公里。费用大部分由州政府承担。明年这个路网还要再延长十公里。 | Since January a new network of cycle paths has been under construction in our town. So far twelve kilometres have been completed. Most of the costs are covered by the state. Next year the network is to be extended by another ten kilometres. # 正在进行的被动用 wird gebaut；已完成的：wurden fertiggestellt，或用状态被动 sind fertiggestellt；费用复数 werden übernommen；情态动词 + 被动不定式：erweitert werden。 ~ An ongoing process: wird gebaut. Completed: wurden fertiggestellt (or the state passive sind fertiggestellt). Plural costs: werden übernommen. Modal verb + passive infinitive: erweitert werden.
`);
  add('c1-grafik', `
p Die Grafik zeigt, wie sich der Anteil der Online-Einkäufe zwischen 2015 und 2023 entwickelt hat. Im Jahr 2015 ___ der Anteil bei zwölf Prozent. Bis 2020 ist er auf 25 Prozent ___. Danach hat sich der Anstieg deutlich ___. Im Vergleich ___ 2015 hat sich der Anteil damit mehr als verdoppelt. | lag / gestiegen;angestiegen / verlangsamt;abgeschwächt / zu;mit | 图表显示了2015年至2023年网购比例的变化。2015年这一比例为百分之十二。到2020年上升到百分之二十五。此后增长明显放缓。与2015年相比，这一比例增加了一倍多。 | The chart shows how the share of online purchases developed between 2015 and 2023. In 2015 the share was twelve percent. By 2020 it had risen to 25 percent. After that the increase slowed down considerably. Compared with 2015, the share has thus more than doubled. # 图表描述常用：bei … Prozent liegen（过去时 lag）；auf … Prozent steigen（完成时 ist gestiegen）；sich verlangsamen / sich abschwächen；im Vergleich zu / mit。 ~ Common phrases for describing charts: bei … Prozent liegen (past: lag); auf … Prozent steigen (Perfekt: ist gestiegen); sich verlangsamen / sich abschwächen; im Vergleich zu / mit.
`);
  add('c1-nominalstil', `
p ___{weil die Mieten steigen} ziehen viele Familien an den Stadtrand. ___{nachdem das Gesetz geändert worden war} hoffte man auf Entspannung. ___{obwohl der Staat eingegriffen hat} bleibt die Lage schwierig. | Wegen der steigenden Mieten;Aufgrund der steigenden Mieten;Infolge der steigenden Mieten / Nach der Änderung des Gesetzes;Nach der Gesetzesänderung / Trotz des Eingreifens des Staates;Trotz des staatlichen Eingreifens;Trotz staatlicher Eingriffe | 由于房租上涨，许多家庭搬到了城市边缘。法律修改后，人们曾希望情况缓和。尽管国家进行了干预，形势依然困难。 | Because of rising rents, many families are moving to the outskirts. After the law was changed, people hoped things would ease. Despite state intervention, the situation remains difficult. # 把括号里的从句改成介词短语：weil → wegen / aufgrund + 第二格；nachdem → nach + 第三格；obwohl → trotz + 第二格。动词变成名词：steigen → die steigenden Mieten，ändern → die Änderung，eingreifen → das Eingreifen。 ~ Turn the clause in brackets into a prepositional phrase: weil → wegen / aufgrund + genitive; nachdem → nach + dative; obwohl → trotz + genitive. The verb becomes a noun: steigen → die steigenden Mieten, ändern → die Änderung, eingreifen → das Eingreifen.
`);
})();
