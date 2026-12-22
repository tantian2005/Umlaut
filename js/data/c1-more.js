/* C1, second extension: rewrite items (u) for TestDaF-style sentence transformation, plus more choice / gap / translation items.
   Written for this app; no real sources are quoted.
   Lines here may carry extra parts after the explanation:
     c … # explanation ~ Chinese meaning ! why option 2 | why option 3 | why option 4
     i … # explanation ~ Chinese meaning
   They go to G.SENT_ZH and G.WHY, the same places the other data files use. */
(function () {
  'use strict';
  G.WHY = G.WHY || {};
  G.SENT_ZH = G.SENT_ZH || {};
  var X = window.GRAMMATIK_EXTEND = window.GRAMMATIK_EXTEND || [];

  function full(q, a) {
    return q.replace(/___/g, a).replace(/\s+([,.!?])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  }
  function add(id, text) {
    var list = G.dsl.parse(text);
    list.forEach(function (ex) {
      var e = ex.e, why = null, zh = null, k = e.indexOf(' ! ');
      if (k >= 0) { why = e.slice(k + 3).split(' | ').map(function (s) { return s.trim(); }); e = e.slice(0, k); }
      k = e.indexOf(' ~ ');
      if (k >= 0) { zh = e.slice(k + 3).trim(); e = e.slice(0, k); }
      ex.e = e.trim();
      if (ex.t === 'c') {
        if (why) G.WHY[ex.q + '|' + ex.o[0]] = why;
        if (zh) G.SENT_ZH[full(ex.q, ex.o[0])] = zh;
      } else if (ex.t === 'i' && zh) {
        G.SENT_ZH[full(ex.q, Array.isArray(ex.a) ? ex.a[0] : ex.a)] = zh;
      }
    });
    X.push({ id: id, ex: list });
  }

  add('c1-nominalstil', `
u {Nominalstil} Weil die Energiepreise stark gestiegen sind, sparen viele Haushalte Strom. | Wegen des starken Anstiegs der Energiepreise sparen viele Haushalte Strom.;Aufgrund des starken Anstiegs der Energiepreise sparen viele Haushalte Strom. | 由于能源价格大幅上涨，许多家庭都在节约用电。 # weil → wegen / aufgrund + Gen；steigen → der Anstieg；副词 stark → 形容词 starken。
u {Nominalstil} Nachdem das Gesetz verabschiedet worden war, protestierten zahlreiche Verbände. | Nach der Verabschiedung des Gesetzes protestierten zahlreiche Verbände. | 法律通过后，众多协会提出了抗议。 # nachdem → nach + Dat；verabschieden → die Verabschiedung；被动句的主语 → 第二格 des Gesetzes。
u {Nominalstil} Obwohl die Kosten hoch sind, hält die Stadt an dem Projekt fest. | Trotz der hohen Kosten hält die Stadt an dem Projekt fest. | 尽管成本很高，市政府仍坚持这个项目。 # obwohl → trotz + Gen；表语 hoch → 定语 die hohen Kosten。
u {Nominalstil} Wenn man die Geräte falsch bedient, können Schäden entstehen. | Bei falscher Bedienung der Geräte können Schäden entstehen. | 如果操作设备不当，可能会造成损坏。 # wenn → bei + Dat；bedienen → die Bedienung；副词 falsch → 形容词 falscher（无冠词，阴性第三格）。
u {Nominalstil} Um die Lehre zu verbessern, wurden zusätzliche Tutorien eingerichtet. | Zur Verbesserung der Lehre wurden zusätzliche Tutorien eingerichtet. | 为了改进教学，增设了辅导课。 # um … zu → zur + 名词（die Verbesserung）；宾语 die Lehre → 第二格 der Lehre。
u {Verbalstil} Bei steigender Nachfrage erhöhen die Anbieter in der Regel die Preise. | Wenn die Nachfrage steigt, erhöhen die Anbieter in der Regel die Preise.;Wenn die Nachfrage steigt, erhöhen die Anbieter die Preise in der Regel.;Falls die Nachfrage steigt, erhöhen die Anbieter in der Regel die Preise. | 需求上升时，供应商通常会提价。 # bei → wenn；steigende Nachfrage → die Nachfrage steigt；从句在前，主句动词 erhöhen 紧跟逗号。
u {Verbalstil} Durch die Einführung von Studiengebühren sank die Zahl der Studienanfänger. | Weil Studiengebühren eingeführt wurden, sank die Zahl der Studienanfänger.;Da Studiengebühren eingeführt wurden, sank die Zahl der Studienanfänger.;Dadurch, dass Studiengebühren eingeführt wurden, sank die Zahl der Studienanfänger. | 由于引入了学费，新生人数下降了。 # 表原因的 durch → weil / da / dadurch, dass；die Einführung von … → … wurden eingeführt（被动）。
c {Langer Satz: Was passt?} Die ___ der neuen Prüfungsordnung durch den Senat ist für das kommende Wintersemester vorgesehen. | Verabschiedung | Verabschieden | Abschied | Verabschiedetheit # verabschieden（通过法规）→ die Verabschiedung；durch + Akk 引出施事。 ~ 参议会预计将在下个冬季学期通过新的考试条例。 ! 名词化不定式 das Verabschieden 是中性，前面的冠词 die 对不上。 | der Abschied 是“告别”，不是“通过（法规）”。 | Verabschiedetheit 这个词不存在。
c {Langer Satz: Was passt?} Mit der ___ des Mindestlohns sollte vor allem die Kaufkraft von Geringverdienern gestärkt werden. | Anhebung | Anheben | Hebung | Aufhebung # einen Lohn anheben → die Anhebung（提高）。 ~ 提高最低工资主要是为了增强低收入者的购买力。 ! das Anheben 是中性，前面应为 dem，不是 der。 | die Hebung 一般指“举起、抬升”，不用于工资。 | die Aufhebung 是“废除”，意思相反。
c {Langer Satz: Was passt?} Die zunehmende Abhängigkeit vieler Unternehmen ___ ausländischen Zulieferern gilt als Risiko für die Wirtschaft. | von | an | zu | auf # abhängig sein von → die Abhängigkeit von：名词保留原来的介词。 ~ 许多企业对外国供应商的依赖日益加深，这被视为经济的一个风险。 ! an 不与 Abhängigkeit 搭配。 | zu 不与 Abhängigkeit 搭配。 | auf 用于 angewiesen sein auf，不用于 Abhängigkeit。
c {Langer Satz: Was passt?} ___ Verzicht auf Plastikverpackungen will der Supermarkt seinen Beitrag zum Umweltschutz leisten. | Durch den | Bei dem | Trotz des | Zum # indem man verzichtet → durch den Verzicht（方式）。 ~ 这家超市希望通过放弃塑料包装为环保做出贡献。 ! bei 表示条件或时间（wenn），这里说的是方式。 | trotz 表示让步，逻辑不通。 | zum 表示目的（um … zu），放弃包装是手段，不是目的。
i {Nominalstil: Die Ergebnisse werden im nächsten Kapitel dargestellt.} Die ___ der Ergebnisse erfolgt im nächsten Kapitel. | Darstellung | darstellen # darstellen → die Darstellung；erfolgen 是名词化文体常用的虚义动词。 ~ 结果将在下一章中呈现。
i {Nominalstil: Nachdem sie ihr Studium erfolgreich abgeschlossen hatte, fand sie sofort eine Stelle.} Nach erfolgreichem ___ des Studiums fand sie sofort eine Stelle. | Abschluss | abschließen # abschließen → der Abschluss；nach + Dat，无冠词 → erfolgreichem（强变化）。 ~ 顺利完成学业后，她马上找到了工作。
i {Verbalstil: Bei Nichtbestehen der Prüfung kann man sie einmal wiederholen.} ___ man die Prüfung nicht besteht, kann man sie einmal wiederholen. | Wenn;Falls | bei → ? # bei + 名词 → wenn / falls 从句。 ~ 如果没有通过考试，可以重考一次。
o 由于缺乏合格的专业人员，许多职位一直空缺。 | Aufgrund des Mangels an qualifizierten Fachkräften bleiben viele Stellen unbesetzt. | Wegen des Mangels an qualifizierten Fachkräften bleiben viele Stellen unbesetzt. # der Mangel an + Dat；aufgrund + Gen → des Mangels。
o 研究结果的发表推迟到了明年。 | Die Veröffentlichung der Forschungsergebnisse wurde auf nächstes Jahr verschoben. | Die Veröffentlichung der Forschungsergebnisse ist auf nächstes Jahr verschoben worden. # veröffentlichen → die Veröffentlichung；verschieben auf + Akk。
`);

  add('c1-partizip', `
u {Partizipialattribut} Die Studie, die im letzten Jahr veröffentlicht wurde, hat viel Aufmerksamkeit erregt. | Die im letzten Jahr veröffentlichte Studie hat viel Aufmerksamkeit erregt. | 去年发表的那项研究引起了很大关注。 # 被动关系从句 → Partizip II 作定语；修饰语放在冠词和分词之间：die … veröffentlichte Studie。
u {Partizipialattribut} Die Zahl der Menschen, die in Städten leben, wächst weltweit. | Die Zahl der in Städten lebenden Menschen wächst weltweit. | 全世界生活在城市里的人口在增长。 # 主动、同时发生 → Partizip I：lebend；der … lebenden Menschen（第二格复数，弱变化）。
u {Partizipialattribut} Die Maßnahmen, die die Regierung beschlossen hat, reichen nicht aus. | Die von der Regierung beschlossenen Maßnahmen reichen nicht aus. | 政府决定的措施是不够的。 # 主动句的主语 → von + Dat；beschließen → beschlossen，复数弱变化 beschlossenen。
u {Partizipialattribut} Die Probleme, die gelöst werden müssen, sind komplexer als erwartet. | Die zu lösenden Probleme sind komplexer als erwartet. | 需要解决的问题比预想的更复杂。 # 必须被…… → zu + Partizip I：die zu lösenden Probleme。
u {Relativsatz} Die seit Jahren steigenden Mieten belasten vor allem junge Familien. | Die Mieten, die seit Jahren steigen, belasten vor allem junge Familien. | 多年来不断上涨的房租尤其给年轻家庭带来负担。 # Partizip I → 主动的现在时关系从句：die Mieten, die … steigen。
u {Relativsatz} Der von vielen Experten kritisierte Plan wurde schließlich aufgegeben. | Der Plan, der von vielen Experten kritisiert worden war, wurde schließlich aufgegeben.;Der Plan, der von vielen Experten kritisiert wurde, wurde schließlich aufgegeben. | 那个受到许多专家批评的计划最终被放弃了。 # Partizip II → 被动关系从句；von + Dat 保留。
u {Relativsatz} Die noch zu klärenden Fragen werden in der nächsten Sitzung besprochen. | Die Fragen, die noch geklärt werden müssen, werden in der nächsten Sitzung besprochen.;Die Fragen, die noch zu klären sind, werden in der nächsten Sitzung besprochen.;Die Fragen, die noch geklärt werden sollen, werden in der nächsten Sitzung besprochen. | 尚待澄清的问题将在下次会议上讨论。 # zu + Partizip I → 关系从句 + müssen + 被动，或 sein + zu。
c {Langer Satz: Was passt?} Die in den letzten Jahren deutlich ___ Zahl internationaler Studierender stellt die Hochschulen vor neue Herausforderungen. | gestiegene | gestiegenen | gestiegen | gestiegener # 已经发生的变化 → Partizip II；die … Zahl 是第一格单数，弱变化 -e。 ~ 近年来明显增加的国际学生人数给高校带来了新的挑战。 ! -en 词尾错：die 后的第一格单数用 -e。 | 没有词尾：分词作定语时必须变格。 | -er 是强变化或阴性第二、三格词尾，这里是第一格。
c {Langer Satz: Was passt?} Die bis Ende Mai ___ Anträge werden bevorzugt bearbeitet. | eingereichten | einreichenden | eingereicht | einzureichend # 已提交的 → Partizip II（被动、已完成）：eingereichten（复数弱变化）。 ~ 五月底前提交的申请将被优先处理。 ! einreichenden 是 Partizip I，意思成了申请“自己在提交”。 | eingereicht 没有词尾，作定语时必须变格。 | einzureichend 缺少词尾 -en。
c {Langer Satz: Was passt?} Bei dem ___ Text handelt es sich um eine gekürzte Fassung eines Zeitungsartikels. | vorliegenden | vorgelegenen | vorliegende | vorlegenden # der vorliegende Text = 手头的这篇文章（Partizip I）；dem 后弱变化 -en。 ~ 本文是一篇报刊文章的删节版。 ! vorgelegen 是 vorliegen 的 Partizip II，不这样作定语。 | vorliegende 词尾错：dem 后要用 -en。 | vorlegenden 来自 vorlegen（提交、出示），意思不对。
c {Langer Satz: Was passt?} Die im Neubaugebiet ___ Wohnungen sind bereits alle vermietet, obwohl sie erst im Herbst fertig werden. | entstehenden | entstandenen | entstehende | entstanden # 还在建造中 → Partizip I：entstehenden。 ~ 新建区正在兴建的公寓已经全部租出，尽管秋天才会完工。 ! entstandenen 表示已经建成，与 erst im Herbst fertig 矛盾。 | entstehende 词尾错：die 后的复数用 -en。 | entstanden 没有词尾，作定语时必须变格。
i {Partizip: Ergänze.} Die von der Universität ___ Studie kommt zu überraschenden Ergebnissen. | durchgeführte | durchführen # 被大学开展的 → Partizip II：durchgeführt + 词尾 -e（die … Studie 第一格）。 ~ 这项由大学开展的研究得出了出人意料的结果。
i {Partizip: Ergänze.} Die ständig ___ Kosten bereiten vielen Kommunen Sorgen. | steigenden | steigen # 正在发生、主动 → Partizip I：steigend + 复数弱变化 -en。 ~ 不断上涨的费用让许多地方政府感到担忧。
i {Partizip: Ergänze.} Die bis Freitag zu ___ Hausarbeit umfasst etwa 15 Seiten. | erledigende | erledigen # zu + Partizip I：zu erledigende（必须完成的）；die … Hausarbeit 第一格 -e。 ~ 这份必须在周五前完成的课程论文大约有 15 页。
o 这篇在报纸上被广泛讨论的文章是一位学生写的。 | Der in der Zeitung viel diskutierte Artikel wurde von einer Studentin geschrieben. | Der in der Zeitung viel diskutierte Artikel wurde von einem Studenten geschrieben. # 扩展分词定语：der … viel diskutierte Artikel；被动 wurde … geschrieben。
o 所有参与研究的人都得到了一笔补偿。 | Alle an der Studie teilnehmenden Personen erhielten eine Entschädigung. | Alle an der Studie beteiligten Personen erhielten eine Entschädigung.;Alle an der Studie teilnehmenden Personen haben eine Entschädigung erhalten. # 扩展分词定语：an der Studie teilnehmend（Partizip I）；alle 后弱变化 -en。
`);

  add('c1-konnektoren', `
u {Mit obwohl} Das Experiment war sorgfältig geplant, trotzdem scheiterte es. | Obwohl das Experiment sorgfältig geplant war, scheiterte es.;Das Experiment scheiterte, obwohl es sorgfältig geplant war. | 尽管实验经过精心策划，还是失败了。 # trotzdem 是副词（主句）→ obwohl 是从属连词，动词放末尾；从句在前时主句以动词开头。
u {Mit sodass} Die Nachfrage war sehr groß. Deshalb wurden die Plätze verlost. | Die Nachfrage war sehr groß, sodass die Plätze verlost wurden.;Die Nachfrage war so groß, dass die Plätze verlost wurden. | 需求非常大，因此名额只能抽签决定。 # deshalb（结果，主句）→ sodass / so …, dass（从句，动词放末尾）。
u {Mit während} Im Norden ist die Arbeitslosigkeit gesunken. Im Süden ist sie dagegen gestiegen. | Während die Arbeitslosigkeit im Norden gesunken ist, ist sie im Süden gestiegen.;Während im Norden die Arbeitslosigkeit gesunken ist, ist sie im Süden gestiegen.;Im Norden ist die Arbeitslosigkeit gesunken, während sie im Süden gestiegen ist. | 北部失业率下降了，而南部却上升了。 # 对比 → während；用了 während 就不再需要 dagegen。
u {Mit je … desto} Wenn man mehr Erfahrung hat, findet man leichter eine Stelle. | Je mehr Erfahrung man hat, desto leichter findet man eine Stelle.;Je mehr Erfahrung man hat, umso leichter findet man eine Stelle. | 经验越多，就越容易找到工作。 # je + 比较级（动词在末尾），desto / umso + 比较级 + 动词 + 主语。
u {Mit indem} Man kann Energie sparen, wenn man die Heizung nachts herunterdreht. | Man kann Energie sparen, indem man die Heizung nachts herunterdreht.;Indem man die Heizung nachts herunterdreht, kann man Energie sparen. | 夜里把暖气调低就可以节约能源。 # 方式 → indem（主从句主语相同）；可分动词在从句末尾合写：herunterdreht。
u {Mit weder … noch} Die Regierung hat das Problem nicht erkannt, und sie hat es auch nicht gelöst. | Die Regierung hat das Problem weder erkannt noch gelöst. | 政府既没有认识到这个问题，也没有解决它。 # nicht … und auch nicht → weder … noch；共用的助动词和宾语只说一次。
u {Mit es sei denn} Die Veranstaltung findet im Freien statt, außer wenn es regnet. | Die Veranstaltung findet im Freien statt, es sei denn, es regnet. | 活动在户外举行，除非下雨。 # außer wenn → es sei denn，后面用主句语序（es regnet）。
c {Langer Satz: Was passt?} Die Studie liefert interessante Ergebnisse, ___ ist die Stichprobe zu klein, um allgemeine Aussagen zu treffen. | allerdings | obwohl | sondern | weshalb # 补充限制 → allerdings（副词占第一位，动词 ist 紧随其后）。 ~ 这项研究提供了有趣的结果，不过样本太小，无法得出普遍结论。 ! obwohl 是从属连词，后面动词要放末尾。 | sondern 只用在否定之后。 | weshalb 引导从句，动词要放末尾，而且这里不是因果关系。
c {Langer Satz: Was passt?} ___ die Opposition den Vorschlag grundsätzlich begrüßt, kritisiert sie die geplante Finanzierung. | Wenngleich | Trotzdem | Sofern | Sobald # 让步（书面语）→ wenngleich = obwohl。 ~ 尽管反对派原则上欢迎这项提议，但仍批评了计划中的资金安排。 ! trotzdem 是副词，不能引导从句。 | sofern 表示条件（只要、如果）。 | sobald 表示时间（一……就）。
c {Langer Satz: Was passt?} Die Mieten steigen weiter, ___ immer mehr Menschen in die Städte ziehen. | zumal | damit | sodass | indem # 补充原因 → zumal（尤其因为）。 ~ 房租继续上涨，尤其是因为越来越多的人搬进城市。 ! damit 表示目的。 | sodass 表示结果，因果方向反了。 | indem 表示方式。
c {Langer Satz: Was passt?} Die Teilnehmer wurden in zwei Gruppen eingeteilt, ___ eine Gruppe ein Training erhielt, die andere nicht. | wobei | wodurch | worauf | weswegen # 补充说明细节 → wobei。 ~ 参与者被分成两组，其中一组接受训练，另一组没有。 ! wodurch 表示“由此（导致）”。 | worauf 表示“此后”或“对此”。 | weswegen 表示“因此”，这里不是因果。
i {Konnektor: Ergänze.} Die Zahl der Bewerber ist gestiegen, ___ die Zahl der Studienplätze gleich geblieben ist. | während;wohingegen | 对比 # 对比 → während / wohingegen。 ~ 申请人数增加了，而学习名额保持不变。
i {Konnektor: Ergänze.} ___ die Daten vollständig vorliegen, kann mit der Auswertung begonnen werden. | Sobald;Wenn | 一……就 # 时间 → sobald；动词 vorliegen 放末尾。 ~ 数据一齐全，就可以开始分析。
i {Konnektor: Ergänze.} Die Methode ist nicht nur günstig, ___ auch sehr zuverlässig. | sondern | nicht nur … # nicht nur … sondern auch。 ~ 这种方法不仅便宜，而且非常可靠。
o 尽管做了许多努力，这个项目还是失败了。 | Trotz zahlreicher Bemühungen ist das Projekt gescheitert. | Trotz vieler Bemühungen ist das Projekt gescheitert.;Trotz zahlreicher Bemühungen scheiterte das Projekt.;Trotz vieler Bemühungen scheiterte das Projekt. # trotz + Gen（复数无冠词 → 强变化 -er）；scheitern 的完成时用 sein。
o 他越努力，成绩就越好。 | Je mehr er sich anstrengt, desto besser werden seine Noten. | Je mehr er sich anstrengt, umso besser werden seine Noten. # je + 比较级 …, desto / umso + 比较级。
`);

  add('c1-redewiedergabe', `
u {Indirekte Rede} Der Minister sagte: „Wir werden die Steuern nicht erhöhen.“ | Der Minister sagte, sie würden die Steuern nicht erhöhen.;Der Minister sagte, man werde die Steuern nicht erhöhen.;Der Minister sagte, die Regierung werde die Steuern nicht erhöhen. | 部长说：“我们不会提高税收。” # wir werden 的 K I 与直陈式相同 → 用 K II würden；人称 wir → sie。
u {Indirekte Rede} Die Forscherin erklärte: „Die Ergebnisse sind noch vorläufig.“ | Die Forscherin erklärte, die Ergebnisse seien noch vorläufig.;Die Forscherin erklärte, dass die Ergebnisse noch vorläufig seien. | 研究员解释说：“这些结果还是初步的。” # sind → K I seien。
u {Indirekte Rede} Der Sprecher betonte: „Das Unternehmen hat keine Fehler gemacht.“ | Der Sprecher betonte, das Unternehmen habe keine Fehler gemacht.;Der Sprecher betonte, dass das Unternehmen keine Fehler gemacht habe. | 发言人强调：“公司没有犯任何错误。” # hat → K I habe；过去的事 → habe + Partizip II。
u {Indirekte Rede} Die Studierenden fragten: „Wann beginnt das Semester?“ | Die Studierenden fragten, wann das Semester beginne. | 学生们问：“学期什么时候开始？” # 特殊疑问句 → 疑问词引导从句；beginnt → K I beginne，放末尾。
u {Indirekte Rede} Die Ärztin riet ihm: „Machen Sie mehr Sport!“ | Die Ärztin riet ihm, er solle mehr Sport machen.;Die Ärztin riet ihm, mehr Sport zu machen.;Die Ärztin riet ihm, er solle mehr Sport treiben. | 医生建议他：“多做运动！” # 命令式 → sollen 的 K I（solle），或 zu 不定式。
u {Mit laut} Wie die Polizei mitteilte, wurde niemand verletzt. | Laut Polizei wurde niemand verletzt.;Laut der Polizei wurde niemand verletzt.;Laut Angaben der Polizei wurde niemand verletzt. | 据警方通报，没有人受伤。 # wie … mitteilte → laut + Dat（无冠词名词常不变格）。
u {Mit zufolge} Nach Angaben des Statistischen Bundesamtes ist die Inflation gesunken. | Den Angaben des Statistischen Bundesamtes zufolge ist die Inflation gesunken.;Dem Statistischen Bundesamt zufolge ist die Inflation gesunken. | 根据联邦统计局的数据，通胀率有所下降。 # zufolge 后置 + Dat：den Angaben … zufolge。
c {Langer Satz: Was passt?} Die Autoren behaupten, ihre Methode ___ deutlich genauer als alle bisherigen Verfahren. | sei | ist | wäre gewesen | seien # 转述他人观点 → K I：sei（主语 ihre Methode 是单数）。 ~ 作者声称，他们的方法比以往所有方法都精确得多。 ! ist 是直陈式，正式转述用 K I。 | wäre gewesen 是过去的非现实，与“现在更精确”不符。 | seien 是复数，主语 Methode 是单数。
c {Langer Satz: Was passt?} Die Kritiker werfen der Regierung vor, sie ___ die Warnungen der Experten jahrelang ignoriert. | habe | hätte gehabt | hat | haben # 转述过去的事 → K I 完成式：habe … ignoriert。 ~ 批评者指责政府多年来无视专家的警告。 ! hätte gehabt 是双重完成式，不成立。 | hat 是直陈式，正式转述用 K I。 | haben 是复数，sie 在这里指 die Regierung，是单数。
c {Langer Satz: Was passt?} In dem Bericht heißt es, die Kosten ___ sich im Vergleich zum Vorjahr verdoppelt. | hätten | haben | hätte | seien # sie haben 的 K I 与直陈式相同 → 用 K II hätten。 ~ 报告中说，费用与前一年相比翻了一番。 ! haben 与直陈式相同，看不出是转述，应换成 K II hätten。 | hätte 是单数，主语 die Kosten 是复数。 | sich verdoppeln 的完成时用 haben，不用 sein。
c {Langer Satz: Was passt?} ___ dem Gutachten soll das Gebäude schon seit Jahren baufällig sein. | Laut | Zufolge | Seitens | Wegen # laut + Dat（前置）= 根据……所说。 ~ 根据鉴定报告，这座建筑多年来就已经存在倒塌危险。 ! zufolge 要后置：dem Gutachten zufolge。 | seitens 表示“来自……方面”，不用于引述来源。 | wegen 表示原因，句意不通。
i {Indirekte Rede: Ergänze.} Der Professor erklärte, er ___ im nächsten Semester keine Sprechstunde. | habe | haben → K I # er hat → K I habe。 ~ 教授解释说，他下学期没有答疑时间。
i {Indirekte Rede: Ergänze.} Die Teilnehmer gaben an, sie ___ mit dem Kurs sehr zufrieden. | seien;wären | sein → K I # sie sind → K I seien。 ~ 参与者表示，他们对这门课程非常满意。
i {Indirekte Rede: Ergänze.} Die Firma teilte mit, man ___ die Produktion vorübergehend einstellen. | müsse | müssen → K I # man muss → K I müsse。 ~ 公司宣布，将不得不暂时停产。
o 据专家称，这种疾病的风险被低估了。 | Experten zufolge wird das Risiko dieser Krankheit unterschätzt. | Laut Experten wird das Risiko dieser Krankheit unterschätzt.;Experten zufolge ist das Risiko dieser Krankheit unterschätzt worden.;Laut Experten ist das Risiko dieser Krankheit unterschätzt worden. # zufolge 后置；被动 wird … unterschätzt。
o 她声称自己对此一无所知。 | Sie behauptete, sie habe davon nichts gewusst. | Sie behauptete, davon nichts gewusst zu haben.;Sie behauptete, dass sie davon nichts gewusst habe. # 转述 → K I：habe … gewusst；也可用 zu 不定式完成式。
`);

  add('c1-modalitaet', `
u {Mit sich lassen} Das Problem kann nicht so einfach gelöst werden. | Das Problem lässt sich nicht so einfach lösen. | 这个问题没那么容易解决。 # können + 被动 → sich lassen + 不定式。
u {Mit sein + zu} Die Formulare müssen vollständig ausgefüllt werden. | Die Formulare sind vollständig auszufüllen. | 表格必须完整填写。 # müssen + 被动 → sein + zu + 不定式；可分动词 aus-zu-füllen。
u {Mit -bar} Diese Ergebnisse können nicht wiederholt werden. | Diese Ergebnisse sind nicht wiederholbar. | 这些结果无法重复。 # können + 被动 → sein + -bar 形容词：wiederholbar。
u {Passiv mit Modalverb} Man muss die Daten vor der Veröffentlichung prüfen. | Die Daten müssen vor der Veröffentlichung geprüft werden.;Vor der Veröffentlichung müssen die Daten geprüft werden. | 数据在发表前必须经过核查。 # man + 情态动词 → 情态动词 + Partizip II + werden。
u {Mit Modalverb} Es ist sehr wahrscheinlich, dass die Preise weiter steigen. | Die Preise dürften weiter steigen. | 价格很可能继续上涨。 # 有根据的推测（很可能）→ dürfte(n)。
u {Mit Modalverb} Man sagt, dass der Politiker Steuern hinterzogen hat. | Der Politiker soll Steuern hinterzogen haben. | 据说这位政客逃税了。 # 据说（别人的说法）→ sollen + 完成式不定式。
u {Mit Modalverb} Er behauptet, dass er das Geld nicht genommen hat. | Er will das Geld nicht genommen haben. | 他声称自己没有拿那笔钱。 # 本人声称 → wollen + 完成式不定式。
c {Langer Satz: Was passt?} Der Fehler ___ beim Kopieren der Daten entstanden sein, denn eine andere Erklärung gibt es nicht. | muss | soll | will | darf # 唯一可能的解释（确定的推测）→ müssen。 ~ 错误一定是在复制数据时产生的，因为没有别的解释。 ! soll 表示“据说”，这里是说话人自己的推断。 | will 表示主语本人声称，Fehler 不会声称。 | darf 表示许可，不表示推测。
c {Langer Satz: Was passt?} Die Anträge ___ bis spätestens 15. Juli beim Studierendensekretariat einzureichen. | sind | haben | werden | müssen # sein + zu + 不定式 = müssen + 被动。 ~ 申请最迟须于7月15日前提交至学生事务处。 ! haben + zu 表示主动的“必须做”，Anträge 不能自己提交。 | werden 不与 zu + 不定式搭配。 | müssen 后面接不带 zu 的不定式（eingereicht werden）。
c {Langer Satz: Was passt?} Die Folgen des Klimawandels ___ sich nur noch begrenzt aufhalten. | lassen | können | sind | werden # sich lassen + 不定式 = können + 被动。 ~ 气候变化的后果只能在有限程度上被遏制了。 ! können 不与 sich 搭配，应为 können … aufgehalten werden。 | sind 不与 sich + 不定式搭配。 | werden sich aufhalten 是将来时，意为“它们将停留”，意思不对。
c {Langer Satz: Was passt?} Die Unterschiede zwischen den Gruppen sind kaum ___. | messbar | gemessen | messend | zu messend # sein + -bar = 能被……。 ~ 各组之间的差异几乎无法测量。 ! sind gemessen 表示“已被测量”的状态，与 kaum 不搭。 | messend 是 Partizip I，表示主动“正在测量”。 | zu messend 不能作表语，应为 zu messen。
i {Modalität: Ergänze.} Der Text ___ sich gut als Einstieg in das Thema verwenden. | lässt | lassen # sich lassen + 不定式；Text 是单数 → lässt。 ~ 这篇文章很适合用作这个主题的入门。
i {Modalität: Ergänze.} Die Ursachen sind noch genauer zu ___. | untersuchen | sein + zu # sein + zu + 不定式 = müssen + 被动。 ~ 原因还需要进一步研究。
i {Modalität: Ergänze.} Das Gerät ist leicht ___ und daher ideal für Reisen. | transportierbar | transportieren → -bar # können + 被动 → -bar 形容词。 ~ 这个设备便于携带，因此非常适合旅行。
o 这个问题无法在短期内解决。 | Das Problem lässt sich nicht kurzfristig lösen. | Das Problem ist nicht kurzfristig zu lösen.;Das Problem kann nicht kurzfristig gelöst werden.;Das Problem lässt sich kurzfristig nicht lösen.;Das Problem ist kurzfristig nicht lösbar.;Das Problem ist kurzfristig nicht zu lösen. # sich lassen、sein + zu、können + 被动、-bar 都可以。
o 据说这位作家住在柏林。 | Der Schriftsteller soll in Berlin wohnen. | Der Schriftsteller soll in Berlin leben.;Die Schriftstellerin soll in Berlin wohnen.;Die Schriftstellerin soll in Berlin leben. # 据说 → sollen + 不定式。
`);

  add('c1-grafik', `
u {Nominalstil} Die Grafik zeigt, wie sich die Zahl der Studierenden entwickelt hat. | Die Grafik zeigt die Entwicklung der Zahl der Studierenden.;Die Grafik zeigt die Entwicklung der Studierendenzahl. | 图表显示了学生人数的变化。 # wie sich … entwickelt hat → die Entwicklung + Gen。
u {Nominalstil} Im Jahr 2022 sind die Preise stark gestiegen. | Im Jahr 2022 kam es zu einem starken Anstieg der Preise.;Im Jahr 2022 gab es einen starken Anstieg der Preise. | 2022年价格大幅上涨。 # steigen → der Anstieg；es kommt zu + Dat 是图表描述的常用表达。
u {Verbalstil} Seit 2015 ist ein kontinuierlicher Rückgang der Geburtenzahlen zu beobachten. | Seit 2015 gehen die Geburtenzahlen kontinuierlich zurück.;Seit 2015 sinken die Geburtenzahlen kontinuierlich.;Die Geburtenzahlen gehen seit 2015 kontinuierlich zurück.;Die Geburtenzahlen sinken seit 2015 kontinuierlich. | 自2015年以来，出生人数持续下降。 # der Rückgang → zurückgehen；形容词 kontinuierlich → 副词。
u {Mit während} 2010 lag der Anteil bei 30 Prozent. 2020 betrug er nur noch 18 Prozent. | Während der Anteil 2010 bei 30 Prozent lag, betrug er 2020 nur noch 18 Prozent.;Während der Anteil im Jahr 2010 bei 30 Prozent lag, betrug er im Jahr 2020 nur noch 18 Prozent. | 2010年这一比例为30%，而2020年只有18%。 # 对比两个时间点 → während；从句动词 lag 放末尾。
u {Passiv} Die Universität befragte im Jahr 2023 rund 2.000 Studierende. | Im Jahr 2023 wurden von der Universität rund 2.000 Studierende befragt.;Rund 2.000 Studierende wurden im Jahr 2023 von der Universität befragt.;Von der Universität wurden im Jahr 2023 rund 2.000 Studierende befragt. | 2023年，大学调查了约2000名学生。 # 主动 → 被动：wurden … befragt；施事 von + Dat。
u {Partizipialattribut} Die Zahl der Haushalte, die online einkaufen, hat sich verdoppelt. | Die Zahl der online einkaufenden Haushalte hat sich verdoppelt. | 网购的家庭数量翻了一番。 # 主动关系从句 → Partizip I：der … einkaufenden Haushalte。
u {Aktiv} Im Diagramm wird der Anteil der Studienabbrecher nach Fächern dargestellt. | Das Diagramm stellt den Anteil der Studienabbrecher nach Fächern dar. | 图表按专业展示了辍学学生的比例。 # 被动 → 主动：das Diagramm 作主语；可分动词 stellt … dar。
c {Langer Satz: Was passt?} Die Zahl der Unfälle ging im Vergleich zum Vorjahr ___ 12 Prozent zurück. | um | von | auf | bei # 变化幅度 → um + 数值。 ~ 与前一年相比，事故数量下降了12%。 ! von 表示起始值，通常还要接 auf。 | auf 表示终值，句意变成“降至12%”。 | bei 用于 liegen bei，表示处于某个数值。
c {Langer Satz: Was passt?} Mit 42 Prozent ___ die Altersgruppe der 30- bis 45-Jährigen den größten Anteil. | stellt | liegt | beträgt | steigt # den größten Anteil stellen = 占比最大。 ~ 30至45岁年龄组占比最大，为42%。 ! liegen 用 bei + 数值，不接宾语 den Anteil。 | betragen 的主语是数值本身（der Anteil beträgt 42 Prozent）。 | steigen 是不及物动词，不能接宾语。
c {Langer Satz: Was passt?} Zwischen 2018 und 2022 ___ die Ausgaben für Bildung nahezu unverändert. | blieben | stiegen | sanken | veränderten # unverändert bleiben = 保持不变。 ~ 2018年至2022年间，教育支出几乎没有变化。 ! stiegen 表示上升，与 unverändert 矛盾。 | sanken 表示下降，与 unverändert 矛盾。 | veränderten 需要 sich，而且与 unverändert 矛盾。
c {Langer Satz: Was passt?} Die Umfrage ___ sich auf die Angaben von 1.500 Unternehmen. | stützt | beruht | basiert | bezieht # sich stützen auf = 以……为依据。 ~ 这项调查以1500家企业提供的数据为依据。 ! beruhen auf 不带 sich。 | basieren auf 不带 sich。 | sich beziehen auf 是“涉及、援引”，不表示数据来源。
i {Grafik: Ergänze.} Der Anteil der Frauen ___ im Jahr 2020 bei 38 Prozent. | lag | liegen # liegen bei + 数值；过去时 lag。 ~ 2020年女性所占比例为38%。
i {Grafik: Ergänze.} Die Zahl der Abonnenten hat sich ___ 2015 und 2020 verdreifacht. | zwischen | 时间段 # zwischen … und … = 在……和……之间。 ~ 2015年至2020年间，订阅者人数增加到原来的三倍。
i {Grafik: Ergänze.} Den ___ Anteil machen mit 8 Prozent die Selbstständigen aus. | geringsten;kleinsten;niedrigsten | gering → 最高级 # 最高级 + 弱变化：den geringsten Anteil。 ~ 自由职业者所占比例最小，为8%。
o 与上一年相比，出口额下降了5%。 | Im Vergleich zum Vorjahr sind die Exporte um 5 Prozent gesunken. | Im Vergleich zum Vorjahr sanken die Exporte um 5 Prozent.;Die Exporte sind im Vergleich zum Vorjahr um 5 Prozent gesunken.;Im Vergleich zum Vorjahr sind die Exporte um 5 Prozent zurückgegangen.;Im Vergleich zum Vorjahr gingen die Exporte um 5 Prozent zurück. # um + 变化量；im Vergleich zu + Dat。
o 图表显示了2010年至2020年间可再生能源的份额。 | Die Grafik zeigt den Anteil erneuerbarer Energien zwischen 2010 und 2020. | Das Schaubild zeigt den Anteil erneuerbarer Energien zwischen 2010 und 2020.;Die Grafik zeigt den Anteil der erneuerbaren Energien zwischen 2010 und 2020.;Die Grafik zeigt den Anteil erneuerbarer Energien von 2010 bis 2020. # 无冠词复数第二格 → erneuerbarer（强变化）。
`);

  add('c1-praepositionen', `
u {Mit infolge} Weil es stark geregnet hatte, wurde die Straße gesperrt. | Infolge starker Regenfälle wurde die Straße gesperrt.;Infolge des starken Regens wurde die Straße gesperrt. | 由于大雨，道路被封闭了。 # 原因（后果）→ infolge + Gen；regnen → der Regen / die Regenfälle。
u {Mit mangels} Weil es nicht genug Teilnehmer gab, fiel der Kurs aus. | Mangels Teilnehmern fiel der Kurs aus.;Mangels Teilnehmer fiel der Kurs aus.;Mangels ausreichender Teilnehmer fiel der Kurs aus. | 由于参加人数不足，课程取消了。 # 因为缺少 → mangels + Gen；复数无冠词时常用第三格 Teilnehmern。
u {Mit ungeachtet} Obwohl es Proteste gab, wurde das Kraftwerk gebaut. | Ungeachtet der Proteste wurde das Kraftwerk gebaut. | 尽管有抗议，发电厂还是建起来了。 # 让步 → ungeachtet + Gen（书面语，相当于 trotz）。
u {Mit zwecks} Um die Daten auszuwerten, wurde eine Software entwickelt. | Zwecks Auswertung der Daten wurde eine Software entwickelt.;Zwecks der Auswertung der Daten wurde eine Software entwickelt. | 为了分析数据，开发了一款软件。 # 目的 → zwecks + Gen（常不带冠词）；auswerten → die Auswertung。
u {Mit anlässlich} Weil die Universität 100 Jahre alt wird, findet ein Festakt statt. | Anlässlich des 100-jährigen Bestehens der Universität findet ein Festakt statt.;Anlässlich des hundertjährigen Bestehens der Universität findet ein Festakt statt.;Anlässlich des 100-jährigen Jubiläums der Universität findet ein Festakt statt. | 为庆祝大学建校100周年，将举行一场庆典。 # 值……之际 → anlässlich + Gen；das Bestehen = 存在、成立。
u {Mit hinsichtlich} Was die Kosten betrifft, gibt es noch offene Fragen. | Hinsichtlich der Kosten gibt es noch offene Fragen. | 在费用方面，还有一些悬而未决的问题。 # was … betrifft → hinsichtlich + Gen（也可用 bezüglich）。
u {Mit innerhalb} Die Arbeit muss in den nächsten drei Monaten abgegeben werden. | Die Arbeit muss innerhalb der nächsten drei Monate abgegeben werden.;Die Arbeit muss innerhalb von drei Monaten abgegeben werden. | 论文必须在接下来的三个月内提交。 # 在……之内 → innerhalb + Gen（没有冠词时用 innerhalb von + Dat）。
c {Langer Satz: Was passt?} ___ des schlechten Wetters fand das Konzert wie geplant im Freien statt. | Ungeachtet | Infolge | Aufgrund | Mangels # 让步（不顾）→ ungeachtet + Gen。 ~ 尽管天气不好，音乐会还是按计划在户外举行了。 ! infolge 表示后果，“因为天气差所以照常举行”说不通。 | aufgrund 表示原因，逻辑不通。 | mangels 表示“缺少”，句意不通。
c {Langer Satz: Was passt?} Die Stiftung vergibt jedes Jahr Stipendien ___ begabter Studierender aus einkommensschwachen Familien. | zugunsten | anstatt | anhand | seitens # 为了……的利益 → zugunsten + Gen。 ~ 该基金会每年为来自低收入家庭的优秀学生提供奖学金。 ! anstatt 表示“代替”。 | anhand 表示“借助、根据”。 | seitens 表示“来自……方面”。
c {Langer Satz: Was passt?} ___ einer Woche nach Eingang der Unterlagen erhalten Sie eine Bestätigung. | Binnen | Während | Seit | Anlässlich # 期限（在……之内）→ binnen / innerhalb。 ~ 收到材料后一周内，您将收到确认函。 ! während 表示“在……期间”，不表示期限。 | seit 表示“自……以来”，用于过去开始的事。 | anlässlich 表示“值……之际”。
c {Langer Satz: Was passt?} Die Kosten werden ___ der Krankenkasse übernommen, sofern ein ärztliches Attest vorliegt. | seitens | zugunsten | anhand | angesichts # 由……方面 → seitens + Gen（公文用语，= von）。 ~ 只要有医生证明，费用将由医疗保险公司承担。 ! zugunsten 表示“有利于”。 | anhand 表示“借助”。 | angesichts 表示“鉴于”。
i {Präposition: Ergänze.} ___ des Streiks fielen zahlreiche Flüge aus. | Wegen;Aufgrund;Infolge | 原因 # 原因 → wegen / aufgrund / infolge + Gen。 ~ 由于罢工，许多航班被取消。
i {Präposition: Ergänze.} ___ ihrer guten Noten erhielt sie ein Stipendium. | Dank;Aufgrund;Wegen | 多亏 # 积极的原因 → dank + Gen / Dat。 ~ 多亏成绩好，她获得了奖学金。
i {Präposition: Ergänze.} Die Bewerbung muss ___ der Frist eingereicht werden. | innerhalb | 在……之内 # innerhalb + Gen。 ~ 申请必须在截止期限内提交。
o 鉴于形势严峻，政府召开了紧急会议。 | Angesichts der ernsten Lage berief die Regierung eine Krisensitzung ein. | Angesichts der ernsten Lage hat die Regierung eine Krisensitzung einberufen.;Angesichts der schwierigen Lage berief die Regierung eine Krisensitzung ein.;Angesichts der ernsten Lage berief die Regierung eine Sondersitzung ein. # angesichts + Gen；einberufen 是可分动词 → berief … ein。
o 除了费用以外，时间也是一个问题。 | Neben den Kosten ist auch die Zeit ein Problem. | Außer den Kosten ist auch die Zeit ein Problem. # neben / außer + Dat。
`);

  add('c1-verbenpraep', `
u {Mit Pronominaladverb} Wir müssen über die Frage diskutieren, wie wir das Projekt finanzieren. | Wir müssen darüber diskutieren, wie wir das Projekt finanzieren. | 我们必须讨论如何为这个项目筹措资金。 # 介词 + die Frage → da(r) + 介词 预指后面的从句：darüber, wie …
u {Mit Pronominaladverb} Die Studie beschäftigt sich mit der Frage, ob Hausaufgaben sinnvoll sind. | Die Studie beschäftigt sich damit, ob Hausaufgaben sinnvoll sind. | 这项研究探讨的是家庭作业是否有意义。 # mit der Frage, ob → damit, ob。
u {Mit Pronominaladverb} Die Studierenden beschweren sich über die hohen Mieten. | Die Studierenden beschweren sich darüber, dass die Mieten so hoch sind.;Die Studierenden beschweren sich darüber, dass die Mieten hoch sind.;Die Studierenden beschweren sich darüber, dass die Mieten zu hoch sind. | 学生们抱怨房租太高。 # über + 名词 → darüber, dass + 从句。
u {Verbalstil} Die Forscher gehen von einer Zunahme der Hitzetage aus. | Die Forscher gehen davon aus, dass die Hitzetage zunehmen.;Die Forscher gehen davon aus, dass die Zahl der Hitzetage zunimmt. | 研究人员预计炎热天数会增加。 # von + 名词 → davon, dass + 从句；die Zunahme → zunehmen。
u {Verbalstil} Wir warten auf die Antwort der Behörde. | Wir warten darauf, dass die Behörde antwortet.;Wir warten darauf, dass die Behörde uns antwortet. | 我们在等政府部门的答复。 # auf + 名词 → darauf, dass + 从句。
u {Nominalstil} Viele zweifeln daran, dass die Methode wirksam ist. | Viele zweifeln an der Wirksamkeit der Methode. | 许多人怀疑这种方法的有效性。 # daran, dass … → an + 名词化（wirksam → die Wirksamkeit）。
u {Nominalstil} Die Bürger protestieren dagegen, dass das Schwimmbad geschlossen wird. | Die Bürger protestieren gegen die Schließung des Schwimmbads.;Die Bürger protestieren gegen die Schließung des Schwimmbades. | 市民们抗议关闭游泳馆。 # dagegen, dass … → gegen + 名词化（schließen → die Schließung）。
c {Langer Satz: Was passt?} Die Hochschule legt großen Wert ___, dass alle Studierenden Zugang zu digitalen Lernmaterialien haben. | darauf | daran | dafür | darin # Wert legen auf → darauf, dass …。 ~ 学校非常重视让所有学生都能获取数字化学习资料。 ! daran 对应 an，Wert legen 用 auf。 | dafür 对应 für，Wert legen 用 auf。 | darin 对应 in，Wert legen 用 auf。
c {Langer Satz: Was passt?} Der Erfolg des Programms beruht vor allem ___, dass die Teilnehmer intensiv betreut werden. | darauf | davon | daran | damit # beruhen auf → darauf, dass …。 ~ 这个项目的成功主要在于参与者得到了深入的指导。 ! davon 对应 von，beruhen 用 auf。 | daran 对应 an，beruhen 用 auf。 | damit 对应 mit，beruhen 用 auf。
c {Langer Satz: Was passt?} Die Experten warnen ___, die Risiken der künstlichen Intelligenz zu unterschätzen. | davor | dafür | darüber | dagegen # warnen vor → davor + zu 不定式。 ~ 专家警告不要低估人工智能的风险。 ! dafür 对应 für，warnen 用 vor。 | darüber 对应 über，warnen 用 vor。 | dagegen 对应 gegen，warnen 用 vor。
c {Langer Satz: Was passt?} ___ hängt es eigentlich ab, ob die Studie fortgesetzt werden kann? | Wovon | Woran | Worauf | Wofür # abhängen von → 疑问代副词 wovon。 ~ 这项研究能否继续，到底取决于什么？ ! woran 对应 an，abhängen 用 von。 | worauf 对应 auf，abhängen 用 von。 | wofür 对应 für，abhängen 用 von。
i {Verb + Präposition: Ergänze.} Die Teilnehmer wurden ___ gebeten, ihre Handys auszuschalten. | darum | um → da(r)+ # bitten um → darum + zu 不定式。 ~ 参与者被要求关掉手机。
i {Verb + Präposition: Ergänze.} Die Ergebnisse deuten ___ hin, dass die Therapie wirkt. | darauf | auf → da(r)+ # hindeuten auf → darauf hin, dass …。 ~ 结果表明这种疗法有效。
i {Verb + Präposition: Ergänze.} Es kommt ___ an, die Ergebnisse richtig zu interpretieren. | darauf | auf → da(r)+ # es kommt auf … an = 关键在于。 ~ 关键在于正确解读结果。
o 我们必须适应新的条件。 | Wir müssen uns an die neuen Bedingungen anpassen. | Wir müssen uns den neuen Bedingungen anpassen. # sich anpassen an + Akk（也可直接接第三格）。
o 结果在很大程度上取决于样本的大小。 | Das Ergebnis hängt in hohem Maße von der Größe der Stichprobe ab. | Die Ergebnisse hängen in hohem Maße von der Größe der Stichprobe ab.;Das Ergebnis hängt stark von der Größe der Stichprobe ab.;Die Ergebnisse hängen stark von der Größe der Stichprobe ab.;Das Ergebnis hängt weitgehend von der Größe der Stichprobe ab. # abhängen von + Dat；ab 放句末。
`);

  add('c1-hypothese', `
u {Ohne wenn} Wenn die Regierung früher gehandelt hätte, wäre die Krise vermeidbar gewesen. | Hätte die Regierung früher gehandelt, wäre die Krise vermeidbar gewesen. | 如果政府早点采取行动，这场危机本来是可以避免的。 # 省略 wenn → 变位动词 hätte 放句首。
u {Ohne wenn} Wenn ich mehr Zeit hätte, würde ich eine zweite Fremdsprache lernen. | Hätte ich mehr Zeit, würde ich eine zweite Fremdsprache lernen. | 如果我有更多时间，我会学第二门外语。 # 省略 wenn → hätte 放句首。
u {Ohne wenn} Wenn die Daten vollständig gewesen wären, hätte man genauere Aussagen treffen können. | Wären die Daten vollständig gewesen, hätte man genauere Aussagen treffen können. | 如果数据当时是完整的，就能得出更精确的结论。 # 省略 wenn → wären 放句首；主句 hätte … treffen können（双不定式）。
u {Irrealer Wunsch} Leider habe ich mich nicht früher beworben. | Hätte ich mich doch früher beworben!;Wenn ich mich doch früher beworben hätte!;Hätte ich mich nur früher beworben!;Wenn ich mich nur früher beworben hätte! | 可惜我没有早点申请。 # 对过去的遗憾 → K II 过去时 + doch / nur。
u {Irrealer Wunsch} Es gibt leider nicht genug Studienplätze. | Wenn es doch genug Studienplätze gäbe!;Gäbe es doch genug Studienplätze!;Wenn es nur genug Studienplätze gäbe!;Gäbe es nur genug Studienplätze! | 可惜没有足够的学习名额。 # 对现在的愿望 → es gibt → gäbe。
u {Mit als ob} Er versteht nicht alles, aber er tut so. | Er tut so, als ob er alles verstehen würde.;Er tut so, als ob er alles verstünde.;Er tut so, als verstünde er alles.;Er tut so, als würde er alles verstehen.;Er tut so, als ob er alles versteht. | 他并不是什么都懂，却装作什么都懂。 # als ob + K II（动词放末尾），或 als + 动词紧跟其后。
u {Mit an deiner Stelle} Ich rate dir, mit dem Professor zu sprechen. | An deiner Stelle würde ich mit dem Professor sprechen.;An deiner Stelle würde ich mit dem Professor reden. | 我建议你去和教授谈谈。 # 给建议 → An deiner Stelle würde ich …（K II）。
c {Langer Satz: Was passt?} An deiner Stelle ___ ich das Angebot nicht ablehnen. | würde | werde | wurde | hätte # 给建议 → An deiner Stelle würde ich …。 ~ 如果我是你，我不会拒绝这个机会。 ! werde 是直陈式将来时，不表示假设。 | wurde 是直陈式过去时。 | hätte … ablehnen 缺少 sollen、können 之类的情态动词，不成立。
c {Langer Satz: Was passt?} Er ___ die Prüfung beinahe nicht bestanden, weil er eine ganze Aufgabe übersehen hatte. | hätte | habe | hat | wäre # beinahe / fast + K II 过去时 = 差点儿（实际没有发生）。 ~ 他差点没通过考试，因为他漏看了一整道题。 ! habe 是 K I，用于转述。 | hat 是直陈式；beinahe 说的是没发生的事，要用 K II。 | bestehen 的完成时用 haben，不用 sein。
c {Langer Satz: Was passt?} Es ___ wünschenswert, wenn mehr Studierende ein Auslandssemester absolvieren würden. | wäre | ist | sei | würde # 委婉表达愿望 → Es wäre wünschenswert, wenn …。 ~ 如果有更多学生去国外交换一个学期，那将是一件好事。 ! ist 是直陈式，与从句中的 würden 不一致。 | sei 是 K I，用于转述。 | würde 后面缺少不定式（würde … sein）。
c {Langer Satz: Was passt?} Ohne die Hilfe ihrer Kommilitonen ___ sie die Hausarbeit nicht rechtzeitig fertigstellen können. | hätte | würde | wäre | hat # 过去的非现实 + 情态动词 → hätte … fertigstellen können（双不定式）。 ~ 要是没有同学的帮助，她不可能按时完成课程论文。 ! würde … können 指现在或将来，这里说的是过去。 | wäre 错：情态动词的完成时用 haben。 | hat 是直陈式，不表示假设。
i {Hypothese: Ergänze.} Wenn ich du ___, würde ich mich sofort bewerben. | wäre | sein → K II # sein → wäre。 ~ 如果我是你，我会马上申请。
i {Hypothese: Ergänze.} Er spricht so gut Deutsch, als ___ er Muttersprachler. | wäre | als + 动词 # als + K II，动词紧跟 als。 ~ 他德语说得那么好，就像是母语者一样。
i {Hypothese: Ergänze.} ___ das Wetter besser gewesen, hätten wir den Ausflug gemacht. | Wäre | 省略 wenn # 省略 wenn → Wäre 放句首。 ~ 要是天气好一点，我们就去郊游了。
o 要是我们当初听了专家的话就好了！ | Hätten wir doch auf die Experten gehört! | Wenn wir doch auf die Experten gehört hätten!;Hätten wir nur auf die Experten gehört!;Wenn wir nur auf die Experten gehört hätten! # 对过去的遗憾 → Hätte … doch …!
o 如果没有互联网，许多工作就不会存在。 | Ohne das Internet gäbe es viele Berufe nicht. | Ohne das Internet würde es viele Berufe nicht geben.;Ohne Internet gäbe es viele Berufe nicht.;Ohne das Internet gäbe es viele Jobs nicht. # ohne + 名词 = 非现实条件；es gibt → gäbe。
`);

  add('c1-textverweise', `
u {Relativsatz} Die Zahl der Bewerber hat sich verdoppelt. Das hat niemand erwartet. | Die Zahl der Bewerber hat sich verdoppelt, was niemand erwartet hat. | 申请人数翻了一番，这是谁都没有预料到的。 # 指代前面整个句子 → 关系代词 was。
u {Relativsatz} Die Mieten steigen weiter. Darüber beklagen sich viele Studierende. | Die Mieten steigen weiter, worüber sich viele Studierende beklagen. | 房租持续上涨，许多学生对此怨声载道。 # 指代整句 + 介词 → wo(r) + 介词：worüber。
u {Relativsatz} Die Studie wurde verlängert. Dadurch konnten mehr Daten erhoben werden. | Die Studie wurde verlängert, wodurch mehr Daten erhoben werden konnten. | 研究被延长了，因此得以收集更多数据。 # dadurch 指代前句 → 关系副词 wodurch，动词放末尾。
u {Relativsatz} Er hat die Prüfung bestanden. Das freut uns sehr. | Er hat die Prüfung bestanden, was uns sehr freut. | 他通过了考试，这让我们非常高兴。 # 指代整句 → was（作从句主语）。
u {Relativsatz} In der Stadt gibt es viele Parks. Dort kann man sich gut erholen. | In der Stadt gibt es viele Parks, wo man sich gut erholen kann.;In der Stadt gibt es viele Parks, in denen man sich gut erholen kann. | 城里有许多公园，在那里可以很好地放松。 # dort → wo / in denen。
u {Mit wobei} Die Preise sind gestiegen. Dabei war der Anstieg bei Lebensmitteln am stärksten. | Die Preise sind gestiegen, wobei der Anstieg bei Lebensmitteln am stärksten war. | 物价上涨了，其中食品涨幅最大。 # dabei → wobei 引导补充说明的从句，动词放末尾。
u {Mit Pronominaladverb} Die Forscher haben eine neue Methode entwickelt. Mit der neuen Methode lassen sich Fehler schneller finden. | Die Forscher haben eine neue Methode entwickelt. Damit lassen sich Fehler schneller finden.;Die Forscher haben eine neue Methode entwickelt. Mit ihr lassen sich Fehler schneller finden. | 研究人员开发了一种新方法，用它可以更快地发现错误。 # 指代前面提到的事物 + 介词 → da(r) + 介词：damit（也可说 mit ihr）。
c {Langer Satz: Was passt?} Die Regierung hat die Steuern gesenkt, ___ vor allem Familien profitieren. | wovon | was | wobei | worauf # profitieren von + 指代整句 → wovon。 ~ 政府降低了税收，这尤其让家庭受益。 ! was 缺少 profitieren 需要的介词 von。 | wobei 表示补充说明，不表示受益的对象。 | worauf 对应 auf，profitieren 用 von。
c {Langer Satz: Was passt?} Getestet wurden ein manuelles und ein automatisches Verfahren. ___ erwies sich als deutlich schneller, da es ohne menschliches Eingreifen auskommt. | Letzteres | Jenes | Dasselbe | Dieser # Letzteres = 后者（das automatische Verfahren）。 ~ 测试了手动和自动两种方法，后者明显更快，因为它不需要人工干预。 ! Jenes 指前者（手动方法），与 ohne menschliches Eingreifen 矛盾。 | Dasselbe 表示“同一个”，这里有两种方法。 | Dieser 是阳性，Verfahren 是中性。
c {Langer Satz: Was passt?} Viele Studierende arbeiten neben dem Studium, ___ sich ihre Studienzeit oft verlängert. | wodurch | womit | worüber | wofür # 指代前句并表示后果 → wodurch（由此）。 ~ 许多学生在学习之余打工，因此学习时间往往被延长。 ! womit 表示“用……、借此”，不表示后果。 | worüber 对应 über，句意不通。 | wofür 对应 für，句意不通。
c {Langer Satz: Was passt?} Die Studie kommt zu dem Ergebnis, dass Musik das Lernen fördert. ___ Ergebnis wird jedoch von anderen Forschern bezweifelt. | Dieses | Jenes | Derselbe | Solch # 指代刚提到的事物 → dies-。 ~ 该研究得出结论，音乐能促进学习，但这一结论受到其他研究者的质疑。 ! jenes 指较远的另一事物，这里只有一个结果。 | derselbe 是阳性，Ergebnis 是中性。 | solch 后面接单数名词要说 ein solches 或 solches。
i {Textverweis: Ergänze.} Die Mieten sind gestiegen, ___ viele Studierende stark belastet. | was | 指代整句 # 指代前面整个句子 → was。 ~ 房租上涨了，这给许多学生带来了沉重负担。
i {Textverweis: Ergänze.} Ich habe von dem neuen Programm gehört. Weißt du mehr ___? | darüber | über → da(r)+ # 指代前面提到的事物 → darüber。 ~ 我听说了那个新项目，你知道更多相关情况吗？
i {Textverweis: Ergänze.} Die Ergebnisse widersprechen ___, was bisher angenommen wurde. | dem | 第三格 # widersprechen + Dat；指代 was 从句 → dem, was …。 ~ 这些结果与此前的假设相矛盾。
o 他没有通过考试，这让所有人都很惊讶。 | Er hat die Prüfung nicht bestanden, was alle sehr überrascht hat. | Er hat die Prüfung nicht bestanden, was alle überrascht hat.;Er hat die Prüfung nicht bestanden, was alle sehr überraschte.;Er bestand die Prüfung nicht, was alle sehr überraschte. # 指代整句 → was；从句动词放末尾。
o 研究人员改进了方法，从而提高了准确性。 | Die Forscher verbesserten die Methode, wodurch die Genauigkeit erhöht wurde. | Die Forscher haben die Methode verbessert, wodurch die Genauigkeit erhöht wurde.;Die Forscher verbesserten die Methode, wodurch die Genauigkeit stieg.;Die Forscher haben die Methode verbessert, wodurch die Genauigkeit gestiegen ist. # 指代前句并表示结果 → wodurch。
`);
})();
