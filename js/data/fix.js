/* Find-the-error items (f): one wrong word in [brackets], the learner taps it and writes the correction.
     f <sentence with [wrong word]> | <correction>;<other accepted> | <Chinese meaning> | <English meaning> # <Chinese explanation> ~ <English explanation>
   The English parts go to G.EN through ex.en (app.js), so en/*.js need no entries for these.
   Written for this app; each sentence has exactly one error. */
(function () {
  'use strict';
  var X = window.GRAMMATIK_EXTEND = window.GRAMMATIK_EXTEND || [];
  function add(id, text) {
    var list = G.dsl.parse(text);
    list.forEach(function (ex) {
      var k = ex.e.indexOf(' ~ ');
      ex.en = { e: ex.e.slice(k + 3).trim(), zh: ex.enZh, s: ex.enZh };   // s: some corrected sentences also appear elsewhere
      ex.e = ex.e.slice(0, k).trim();
      delete ex.enZh;
    });
    X.push({ id: id, ex: list });
  }

  add('b1-praeteritum', `
f Gestern [habe] ich mit dem Zug nach Berlin gefahren. | bin | 昨天我坐火车去了柏林。 | Yesterday I went to Berlin by train. # fahren 表示位置移动，现在完成时用 sein：ich bin gefahren。 ~ fahren expresses movement from A to B, so the Perfekt uses sein: ich bin gefahren.
f Als Kind [spiele] ich jeden Tag im Garten. | spielte | 小时候我每天在花园里玩。 | As a child I played in the garden every day. # Als Kind 说的是过去，叙述过去要用过去时 spielte。 ~ Als Kind refers to the past, so the narration needs the Präteritum spielte.
`);
  add('b1-nebensatz', `
f Ich bleibe heute zu Hause, [weil] ich bin krank. | denn | 我今天待在家里，因为我病了。 | I'm staying at home today because I'm ill. # 逗号后是主句语序（动词在第二位），要用 denn；用 weil 时动词放句末：weil ich krank bin。 ~ The clause after the comma has main-clause order (verb second), so it needs denn. With weil the verb goes to the end: weil ich krank bin.
f Ich weiß nicht, [wenn] der Kurs morgen stattfindet. | ob | 我不知道课程明天是否举行。 | I don't know whether the course takes place tomorrow. # 间接一般疑问句（是否）用 ob；wenn 表示条件或时间。 ~ An indirect yes/no question ("whether") takes ob; wenn is for conditions or time.
`);
  add('b1-reflexiv', `
f Du musst [mich] beeilen, sonst verpassen wir den Bus. | dich | 你得快点，不然我们赶不上公交车了。 | You have to hurry, otherwise we'll miss the bus. # 反身代词要和主语一致：du → dich。 ~ The reflexive pronoun agrees with the subject: du → dich.
f Ich wasche [mich] vor dem Essen die Hände. | mir | 我饭前洗手。 | I wash my hands before eating. # 句中已有第四格宾语 die Hände，反身代词用第三格 mir。 ~ The sentence already has an accusative object (die Hände), so the reflexive pronoun is dative: mir.
`);
  add('b1-wechselpraep', `
f Ich hänge das Bild an [der] Wand. | die | 我把画挂到墙上。 | I'm hanging the picture on the wall. # 这里的 hängen 是动作、有方向（wohin?），an 加第四格：an die Wand。 ~ Here hängen is an action with a direction (wohin?), so an takes the accusative: an die Wand.
f Das Buch liegt schon seit Tagen auf [den] Tisch. | dem | 那本书已经在桌上放了好几天了。 | The book has been lying on the table for days. # liegen 表示位置（wo?），auf 加第三格：auf dem Tisch。 ~ liegen describes a position (wo?), so auf takes the dative: auf dem Tisch.
`);
  add('b1-adjektiv', `
f Ich habe mir einen [neu] Laptop gekauft. | neuen | 我给自己买了一台新笔记本电脑。 | I bought myself a new laptop. # einen 是阳性第四格，形容词词尾 -en：einen neuen Laptop。 ~ After einen (masculine accusative) the adjective ending is -en: einen neuen Laptop.
f Mit [kaltes] Wasser kann man keinen Tee kochen. | kaltem | 用冷水泡不了茶。 | You can't make tea with cold water. # mit 加第三格，没有冠词时形容词用强变化：mit kaltem Wasser。 ~ mit takes the dative; without an article the adjective takes the strong ending: mit kaltem Wasser.
`);
  add('b1-komparativ', `
f Mein Bruder ist zwei Jahre älter [wie] ich. | als | 我哥哥比我大两岁。 | My brother is two years older than me. # 比较级后用 als；wie 用于同级比较（so alt wie）。 ~ After a comparative use als; wie is for equality (so alt wie).
`);
  add('b1-relativ', `
f Das ist der Mann, [der] ich gestern geholfen habe. | dem | 这就是我昨天帮过的那个男人。 | That is the man I helped yesterday. # helfen 支配第三格，关系代词用 dem。 ~ helfen takes the dative, so the relative pronoun is dem.
`);
  add('b1-zu', `
f Ich versuche, jeden Tag ein bisschen Deutsch [lernen]. | zu lernen | 我尽量每天学一点德语。 | I try to learn a bit of German every day. # versuchen 后接带 zu 的不定式：Deutsch zu lernen。 ~ versuchen is followed by an infinitive with zu: Deutsch zu lernen.
`);
  add('b1-konjunktiv2', `
f Wenn ich mehr Zeit hätte, [werde] ich öfter reisen. | würde | 如果我有更多时间，我会更常去旅行。 | If I had more time, I would travel more often. # 非现实条件句，主句也用第二虚拟式：würde + 不定式。 ~ In an unreal condition the main clause also uses Konjunktiv II: würde + infinitive.
`);
  add('b1-passiv', `
f Die Zeitungen werden jeden Morgen um sechs Uhr [gebringt]. | gebracht | 报纸每天早上六点送来。 | The newspapers are delivered every morning at six. # bringen 是不规则动词，第二分词是 gebracht。 ~ bringen is irregular; its past participle is gebracht.
f Die Tür muss abends abgeschlossen [wird]. | werden | 门晚上必须锁上。 | The door must be locked in the evening. # 情态动词 + 被动：第二分词 + werden（不定式）。 ~ Modal verb + passive: past participle + werden (infinitive).
`);
  add('b1-genitiv', `
f Das ist das Auto [meinem] Vaters. | meines | 这是我父亲的车。 | That is my father's car. # 第二格表示所属，阳性：meines Vaters。 ~ The genitive shows possession; masculine: meines Vaters.
`);
  add('b1-praepverben', `
f Ich warte schon seit einer Stunde [für] den Bus. | auf | 我已经等公交车等了一个小时。 | I've been waiting for the bus for an hour. # warten auf + 第四格，不能照英语说 für。 ~ It is warten auf + accusative; don't copy English "for" (für).
`);
  add('b2-konnektoren', `
f [Obwohl] des schlechten Wetters fand das Fest statt. | Trotz | 尽管天气不好，节日照常举行。 | Despite the bad weather, the festival took place. # obwohl 是连词，后面要接从句；接第二格名词要用介词 trotz。 ~ obwohl is a conjunction and needs a clause; before a genitive noun phrase use the preposition trotz.
f Sowohl die Studierenden [oder] die Lehrenden waren zufrieden. | als auch;wie auch | 学生和老师都很满意。 | Both the students and the teachers were satisfied. # sowohl … als auch（既……也……）是固定搭配。 ~ sowohl … als auch ("both … and") is a fixed pair.
`);
  add('b2-ndeklination', `
f Ich habe gestern lange mit dem [Student] gesprochen. | Studenten | 我昨天和那个大学生谈了很久。 | I talked to the student for a long time yesterday. # Student 属于 n-变格，除第一格外都加 -en：mit dem Studenten。 ~ Student is an n-noun: every case except the nominative adds -en: mit dem Studenten.
`);
  add('b2-k2-vergangenheit', `
f Wenn ich das gewusst [hatte], wäre ich früher gekommen. | hätte | 要是我早知道，我就早点来了。 | If I had known that, I would have come earlier. # 过去的非现实条件用第二虚拟式过去时：hätte gewusst；hatte 是直陈式。 ~ An unreal past condition uses Konjunktiv II past: hätte gewusst; hatte is indicative.
`);
  add('b2-passiv', `
f Der Antrag muss bis Freitag eingereicht [worden]. | werden | 申请必须在周五前提交。 | The application must be submitted by Friday. # 情态动词 + 被动现在时：eingereicht werden；worden 只用于完成时。 ~ Modal + present passive: eingereicht werden; worden is only used in perfect tenses.
`);
  add('b2-infinitiv', `
f Er ging nach Hause, ohne sich [verabschieden]. | zu verabschieden | 他没告别就回家了。 | He went home without saying goodbye. # ohne … zu + 不定式。 ~ ohne … zu + infinitive.
`);
  add('b2-k1', `
f Der Minister sagte, er [hat] davon nichts gewusst. | habe | 部长说他对此一无所知。 | The minister said he had known nothing about it. # 间接引语用第一虚拟式：er habe gewusst。 ~ Reported speech uses Konjunktiv I: er habe gewusst.
`);
  add('b2-relativ', `
f Die Nachbarin, [dessen] Hund immer bellt, ist eigentlich sehr nett. | deren | 那位狗总是叫的女邻居其实人很好。 | The neighbour whose dog always barks is actually very nice. # 关系代词第二格看先行词：Nachbarin 是阴性，用 deren。 ~ The genitive relative pronoun follows the antecedent: Nachbarin is feminine, so deren.
`);
  add('b2-praep-genitiv', `
f Innerhalb [einem] Woche müssen Sie auf das Schreiben antworten. | einer | 您必须在一周内答复这封信。 | You must reply to the letter within a week. # innerhalb 支配第二格，阴性：innerhalb einer Woche。 ~ innerhalb takes the genitive; feminine: innerhalb einer Woche.
`);
  add('b2-nvv', `
f Die Regierung hat gestern eine wichtige Entscheidung [gemacht]. | getroffen | 政府昨天做出了一个重要决定。 | The government made an important decision yesterday. # 固定搭配是 eine Entscheidung treffen，不说 machen。 ~ The fixed collocation is eine Entscheidung treffen, not machen.
`);
  add('b2-adjpraep', `
f Ich bin sehr stolz [über] meine Tochter. | auf | 我为我女儿感到很骄傲。 | I'm very proud of my daughter. # stolz auf + 第四格。 ~ stolz auf + accusative.
`);
  add('c1-nominalstil', `
f Nach [die] Verabschiedung des Gesetzes protestierten zahlreiche Verbände. | der | 法律通过后，众多协会提出抗议。 | After the law was passed, numerous associations protested. # nach 支配第三格：nach der Verabschiedung。 ~ nach takes the dative: nach der Verabschiedung.
`);
  add('c1-partizip', `
f Die im letzten Jahr [veröffentlichen] Studie sorgte für Aufsehen. | veröffentlichte | 去年发表的那项研究引起了轰动。 | The study published last year caused a stir. # 分词定语表示被动、已完成，用第二分词并加词尾：die veröffentlichte Studie。 ~ A participle attribute with a passive, completed meaning uses the past participle with an ending: die veröffentlichte Studie.
f Das stark [gestiegende] Interesse an Elektroautos überrascht die Branche. | gestiegene | 人们对电动车的兴趣大增，这让业内感到意外。 | The sharp rise in interest in electric cars surprises the industry. # steigen 的第二分词是 gestiegen，作定语加词尾：das gestiegene Interesse。 ~ The past participle of steigen is gestiegen; as an attribute it takes an ending: das gestiegene Interesse.
`);
  add('c1-konnektoren', `
f Die Kosten sind stark gestiegen; [trotzdem] ist die Nachfrage gesunken. | deshalb;daher;deswegen;folglich;darum | 成本大幅上升，因此需求下降了。 | Costs have risen sharply; demand has therefore fallen. # 需求下降是成本上升的结果，要用表示结果的 deshalb / folglich；trotzdem 表示让步。 ~ The fall in demand is a consequence, so use deshalb / folglich; trotzdem expresses a concession.
`);
  add('c1-redewiedergabe', `
f Die Forscher behaupten, die Ergebnisse [sind] eindeutig. | seien | 研究人员声称，结果是明确的。 | The researchers claim the results are clear. # 转述他人观点用第一虚拟式：die Ergebnisse seien eindeutig。 ~ Reporting someone else's claim uses Konjunktiv I: die Ergebnisse seien eindeutig.
`);
  add('c1-hypothese', `
f Hätte man die Warnungen ernst genommen, [ist] der Schaden geringer gewesen. | wäre | 如果当时认真对待警告，损失会小一些。 | Had the warnings been taken seriously, the damage would have been smaller. # 主句也要用第二虚拟式过去时：wäre … gewesen。 ~ The main clause also needs Konjunktiv II past: wäre … gewesen.
`);
  add('c1-verbenpraep', `
f Viele Experten zweifeln [über] der Wirksamkeit der Maßnahme. | an | 许多专家怀疑这项措施的有效性。 | Many experts doubt the effectiveness of the measure. # zweifeln an + 第三格：an der Wirksamkeit。 ~ zweifeln an + dative: an der Wirksamkeit.
`);
  add('c1-grafik', `
f Der Anteil der Studierenden ist seit 2015 um fünf Prozent [gestiegt]. | gestiegen | 自2015年以来，大学生的比例上升了百分之五。 | Since 2015 the share of students has risen by five percent. # steigen 是不规则动词：ist gestiegen。 ~ steigen is irregular: ist gestiegen.
`);
  add('c1-praepositionen', `
f Angesichts [die] hohen Kosten wurde das Projekt vorerst gestoppt. | der | 鉴于成本高昂，项目暂时被叫停。 | In view of the high costs, the project was stopped for the time being. # angesichts 支配第二格：angesichts der hohen Kosten。 ~ angesichts takes the genitive: angesichts der hohen Kosten.
`);
  add('b1-temporal', `
f [Wenn] ich gestern nach Hause kam, war niemand da. | Als | 我昨天回到家时，家里一个人都没有。 | When I came home yesterday, nobody was there. # 过去发生一次的事用 als；wenn 用于现在、将来或过去反复发生的事。 ~ A single event in the past takes als; wenn is for the present, the future or repeated past events.
`);
  add('b1-futur', `
f Nächstes Jahr [wird] wir nach Spanien fliegen. | werden | 明年我们要飞去西班牙。 | Next year we will fly to Spain. # 主语 wir → werden。 ~ The subject is wir → werden.
`);
  add('b1-lassen', `
f Ich habe mein Auto gestern in der Werkstatt reparieren [gelassen]. | lassen | 我昨天把车送到修车厂修了。 | I had my car repaired at the garage yesterday. # lassen 和另一个不定式连用时，完成时用双不定式：reparieren lassen，不用 gelassen。 ~ When lassen is used with another infinitive, the Perfekt uses the double infinitive: reparieren lassen, not gelassen.
`);
  add('b2-praefix', `
f Der Professor hat die Prüfung auf nächste Woche [geverschoben]. | verschoben | 教授把考试推迟到了下周。 | The professor postponed the exam until next week. # ver- 是不可分前缀，第二分词不加 ge-：verschoben。 ~ ver- is an inseparable prefix, so the past participle has no ge-: verschoben.
`);
  add('b2-vermutung', `
f Er antwortet nicht. Er [muss] vielleicht schon schlafen. | könnte;kann;dürfte | 他不回答，可能已经睡了。 | He isn't answering. He might already be asleep. # vielleicht 表示不太确定，用 könnte / kann；muss 表示几乎肯定，和 vielleicht 矛盾。 ~ vielleicht expresses uncertainty, so use könnte / kann; muss means almost certain and clashes with vielleicht.
`);
  add('b2-partizip', `
f Der [gestohlene] Dieb wurde noch am selben Tag gefasst. | flüchtige;geflüchtete;fliehende | 那个逃跑的小偷当天就被抓住了。 | The fleeing thief was caught the same day. # 小偷不是「被偷的」：gestohlen 只能修饰被偷的东西（das gestohlene Fahrrad）。这里要用主动意义的 flüchtig / geflüchtet。 ~ The thief was not "stolen": gestohlen can only describe the stolen thing (das gestohlene Fahrrad). Here you need an active meaning: flüchtig / geflüchtet.
`);
  add('b2-nominal', `
f Nach [die] Ankunft des Zuges stiegen alle Fahrgäste aus. | der | 火车到站后，所有乘客都下了车。 | After the train arrived, all passengers got off. # nach 支配第三格：nach der Ankunft。 ~ nach takes the dative: nach der Ankunft.
`);
  add('c1-modalitaet', `
f Die Hausarbeit ist bis Ende März [abgeben]. | abzugeben | 学期论文须在三月底前提交。 | The term paper must be handed in by the end of March. # sein + zu + 不定式表示必须（被动意义）；可分动词 zu 放中间：abzugeben。 ~ sein + zu + infinitive expresses an obligation (passive meaning); with a separable verb zu goes in the middle: abzugeben.
`);
  add('c1-textverweise', `
f Die Kosten sind gestiegen, [das] viele Familien stark belastet. | was | 费用上涨了，这给许多家庭带来沉重负担。 | Costs have risen, which puts a heavy burden on many families. # 指代前面整个句子的关系代词用 was，不用 das。 ~ A relative pronoun that refers to the whole previous clause is was, not das.
`);
  add('b2-satzverbindungen', `
f Es regnete den ganzen Tag, [weil] blieben wir zu Hause. | deshalb;daher;deswegen;darum | 下了一整天雨，所以我们待在家里。 | It rained all day, so we stayed at home. # 逗号后是「动词 + 主语」，要用连接副词 deshalb / daher；用 weil 的话动词放句末，而且意思也反了。 ~ After the comma comes verb + subject, so you need an adverb like deshalb / daher; weil would put the verb at the end and reverse the meaning.
`);
  add('b2-partikeln', `
f Was ist [mal] hier los? Warum schreien alle so? | denn | 这里到底怎么了？为什么大家都在喊？ | What's going on here? Why is everyone shouting? # 疑问句里表示惊讶、关心用 denn；mal 用于缓和请求和命令。 ~ In questions, surprise or concern is expressed with denn; mal softens requests and commands.
`);
  add('b1-praeteritum', `
f Ich [habe] heute schon um sechs Uhr aufgestanden. | bin | 我今天六点就起床了。 | I got up at six o'clock today. # aufstehen 表示状态改变（从躺到站），完成时用 sein：ich bin aufgestanden。 ~ aufstehen is a change of state (from lying to standing), so the Perfekt uses sein: ich bin aufgestanden.
`);
  add('b1-adjektiv', `
f Wir wohnen in einem [große] Haus mit Garten. | großen | 我们住在一栋带花园的大房子里。 | We live in a big house with a garden. # in + 第三格（位置），einem 之后形容词词尾 -en：in einem großen Haus。 ~ in + dative (position); after einem the adjective ending is -en: in einem großen Haus.
`);
  add('b1-relativ', `
f Die Kinder, [die] ich Bücher geschenkt habe, haben sich sehr gefreut. | denen | 我送了书的那些孩子非常高兴。 | The children I gave books to were very happy. # schenken + 第三格（送给谁），复数第三格关系代词是 denen。 ~ schenken takes a dative (to whom); the dative plural relative pronoun is denen.
`);
  add('b2-adjpraep', `
f Viele Eltern sind besorgt [über] die Zukunft ihrer Kinder. | um | 很多父母为孩子的未来担忧。 | Many parents are worried about their children's future. # besorgt um + 第四格（为……担忧）。 ~ besorgt um + accusative (worried about).
`);
  add('b2-k1', `
f Die Sprecherin sagte, die Firma [wird] im nächsten Jahr 300 Stellen abbauen. | werde | 女发言人说，公司明年将裁减 300 个职位。 | The spokeswoman said the company would cut 300 jobs next year. # 转述将来的事用第一虚拟式 werde，直陈式 wird 不用于间接引语。 ~ Reported future uses Konjunktiv I werde; the indicative wird is not used in reported speech.
`);
})();
