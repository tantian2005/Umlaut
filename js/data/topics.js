/* Extra B1 practice for two topics that had few items: indirect questions (b1-nebensatz) and
   negation with nicht / kein (b1-satzstellung). Added to the existing units, so progress is unchanged.
   Same line format as js/data/dsl.js, with the English written next to the Chinese:
     c, i:     … # <Chinese explanation> ~ <English explanation> ~ <Chinese meaning> ~ <English meaning>
     c adds:   ! <why wrong option 1> | <2> | <3> ! <the same in English>   (go to G.WHY / ex.en.w)
     o:        … # <Chinese explanation> ~ <English explanation> ~ <English prompt>
   (f lines carry their meanings in the | fields, as in fix.js.) English goes to G.EN through ex.en (app.js). */
(function () {
  'use strict';
  var X = window.GRAMMATIK_EXTEND = window.GRAMMATIK_EXTEND || [];
  function add(id, text) {
    var list = G.dsl.parse(text);
    list.forEach(function (ex) {
      var w = ex.e.split(' ! ');
      ex.e = w[0];
      if (w.length === 3) {
        G.WHY = G.WHY || {};
        G.WHY[ex.q + '|' + ex.o[0]] = w[1].split(' | ');
        ex.enW = w[2].split(' | ');
      }
      var p = ex.e.split(' ~ ').map(function (s) { return s.trim(); });
      ex.e = p[0];
      ex.en = { e: p[1] };
      if (ex.t === 'o') ex.en.zh = p[2];
      else if (ex.t === 'f') { ex.en.zh = ex.enZh; ex.en.s = ex.enZh; }
      else { ex.zh = p[2]; ex.en.zh = p[3]; }
      if (ex.enW) { ex.en.w = ex.enW; delete ex.enW; }
      delete ex.enZh;
    });
    X.push({ id: id, ex: list });
  }

  add('b1-nebensatz', `
c Können Sie mir sagen, ___ der Zug nach Köln abfährt? | wann | ob | dass | wenn # 间接特殊疑问句保留疑问词：Wann fährt der Zug ab? → …, wann der Zug abfährt。 ~ An indirect w-question keeps its question word: Wann fährt der Zug ab? → …, wann der Zug abfährt. ~ 您能告诉我去科隆的火车什么时候开吗？ ~ Can you tell me when the train to Cologne leaves? ! ob 只用于“是否”，这里问的是时间。 | dass 引出陈述，不能提问。 | wenn 是“如果 / 每当”，不用来提问。 ! ob only means 'whether'; here the question is about time. | dass introduces a statement and cannot ask anything. | wenn means 'if / whenever' and never asks a question.
c Ich frage mich, ___ das Restaurant heute geöffnet hat. | ob | wenn | dass | wann # 原句是一般疑问句（Hat das Restaurant heute geöffnet?），变成间接疑问句要用 ob“是否”。 ~ The original is a yes/no question (Hat das Restaurant heute geöffnet?), so the indirect question uses ob 'whether'. ~ 我在想这家餐馆今天开不开门。 ~ I wonder whether the restaurant is open today. ! wenn 是“如果 / 每当”，不用来提问。 | dass 引出陈述，这里是一个问题。 | wann 问时间，但“今天”已经说了时间，这里问的是开不开。 ! wenn means 'if / whenever' and never asks a question. | dass introduces a statement, but this is a question. | wann asks about time, but 'today' is already given; the question is whether it is open.
c Weißt du, ___? | wo der Schlüssel liegt | wo liegt der Schlüssel | wo der Schlüssel ist liegt | ob wo der Schlüssel liegt # 间接疑问句是从句：疑问词 + 主语 + … + 变位动词。 ~ An indirect question is a subordinate clause: question word + subject + … + conjugated verb at the end. ~ 你知道钥匙放在哪儿吗？ ~ Do you know where the key is? ! 间接疑问句是从句，动词 liegt 要放在句末。 | 句末有两个动词，ist 是多余的。 | ob 和 wo 不能连用，一个从句只要一个引导词。 ! The indirect question is a subordinate clause, so liegt goes to the end. | Two verbs at the end: ist is one too many. | ob and wo cannot be combined; a clause takes one linking word.
c Mich interessiert, ___ du über das Thema denkst. | was | dass | ob | wie viel # 原句 Was denkst du über das Thema? 疑问词 was 保留，动词 denkst 放句末。 ~ From Was denkst du über das Thema?: the question word was stays, the verb denkst goes to the end. ~ 我想知道你对这个话题怎么看。 ~ I'd like to know what you think about the topic. ! dass 引出陈述，这里是在问“什么”。 | ob 表示“是否”，但 denken 后面缺了宾语。 | wie viel 问数量，和 denken 搭不上。 ! dass introduces a statement; here the question is 'what'. | ob means 'whether', but then denken would have no object. | wie viel asks about an amount and doesn't fit denken.
i Die Lehrerin fragt, ___ wir die Hausaufgaben schon gemacht haben. | ob | ob / wann / wo # 转述一般疑问句（Habt ihr …?）用 ob。 ~ Reporting a yes/no question (Habt ihr …?) takes ob. ~ 老师问我们作业做完了没有。 ~ The teacher asks whether we've already done the homework.
i Kannst du mir erklären, ___ dieses Gerät funktioniert? | wie | wie / wo / ob # 问“怎样运作”用 wie，动词 funktioniert 放句末。 ~ Asking 'how it works' takes wie; the verb funktioniert goes to the end. ~ 你能给我解释一下这台机器怎么用吗？ ~ Can you explain to me how this device works?
o 我想知道这门课多少钱。 | Ich möchte wissen, wie viel der Kurs kostet. # wie viel 引导间接疑问句，kostet 放句末。 ~ wie viel introduces the indirect question; kostet goes to the end. ~ I'd like to know how much the course costs.
o 你知道图书馆几点关门吗？ | Weißt du, wann die Bibliothek schließt? # 主句是疑问句（Weißt du …?），从句里动词 schließt 仍在末尾。 ~ The main clause is a question (Weißt du …?); in the clause the verb schließt still goes to the end. ~ Do you know when the library closes?
f Sie fragt, [wenn] der Kurs beginnt. | wann | 她问课程什么时候开始。 | She asks when the course starts. # 问时间的间接疑问句用 wann；wenn 是“如果 / 每当”，不能用来提问。 ~ An indirect question about time takes wann; wenn means 'if / whenever' and never asks a question.
f Er hat mich gefragt, [dass] ich mitkommen möchte. | ob | 他问我想不想一起去。 | He asked me whether I'd like to come along. # 转述一般疑问句用 ob“是否”，dass 只引出陈述内容。 ~ A reported yes/no question takes ob 'whether'; dass only introduces statements.
`);

  add('b1-satzstellung', `
c Ich habe heute leider ___ Zeit. | keine | nicht | nicht eine | kein # Zeit 前没有冠词，用 kein 否定；Zeit 是阴性，第四格 keine。 ~ Zeit has no article, so it is negated with kein; Zeit is feminine, accusative keine. ~ 我今天可惜没有时间。 ~ Unfortunately I don't have time today. ! Zeit 前没有冠词，否定名词要用 kein。 | nicht eine 只在强调“一个也没有”时用，这里不对。 | Zeit 是阴性，第四格是 keine，不是 kein。 ! Zeit has no article, so the noun is negated with kein. | nicht eine only stresses 'not a single one' and doesn't fit here. | Zeit is feminine, so the accusative is keine, not kein.
c Das ist ___ mein Fahrrad. | nicht | kein | keines | nichts # 名词带物主代词（mein）时用 nicht 否定，不用 kein。 ~ A noun with a possessive (mein) is negated with nicht, not kein. ~ 这不是我的自行车。 ~ That's not my bike. ! 名词已经有物主代词 mein，不能再加 kein。 | keines 是代词形式（“一个也不”），不能放在 mein 前。 | nichts 是“什么都没有”，不用来否定名词。 ! The noun already has the possessive mein, so kein cannot be added. | keines is a pronoun ('none') and cannot stand before mein. | nichts means 'nothing' and doesn't negate a noun.
c Wir fahren ___ nach Italien, sondern nach Spanien. | nicht | kein | keine | nichts # 只否定一个成分（nach Italien）时，nicht 放在它前面，后面常接 sondern。 ~ When only one part is negated (nach Italien), nicht goes right before it, often followed by sondern. ~ 我们不去意大利，而是去西班牙。 ~ We're not going to Italy but to Spain. ! kein 只放在名词前，nach Italien 是介词短语。 | keine 同样只用在名词前。 | nichts 是“什么都没有”，这里是否定地点。 ! kein only stands before a noun; nach Italien is a prepositional phrase. | keine likewise only goes before a noun. | nichts means 'nothing'; here a place is negated.
c Ich kann ___. | dir leider nicht helfen | nicht dir leider helfen | dir helfen leider nicht | dir leider helfen nicht # 否定整句时 nicht 放在句末的不定式 helfen 前面；代词 dir 靠前。 ~ Negating the whole sentence: nicht goes before the infinitive helfen at the end; the pronoun dir comes early. ~ 可惜我帮不了你。 ~ Unfortunately I can't help you. ! nicht 不能放在代词 dir 前面，这样读起来是在否定 dir。 | 不定式 helfen 要在句末，nicht 在它前面。 | nicht 必须放在句末的不定式之前。 ! nicht cannot come before the pronoun dir; that would negate dir. | The infinitive helfen goes to the end, with nicht before it. | nicht must come before the infinitive at the end.
i Ich brauche ___ Auto, ich fahre lieber Rad. | kein | kein / nicht # das Auto 是中性，“不需要一辆车”：ein Auto → kein Auto。 ~ das Auto is neuter; 'not need a car': ein Auto → kein Auto. ~ 我不需要车，我更喜欢骑自行车。 ~ I don't need a car, I prefer to cycle.
i Sie hat den Brief noch ___ gelesen. | nicht | kein / nicht # den Brief 带定冠词，用 nicht；它放在句末的 Partizip II 前面。 ~ den Brief has a definite article, so nicht; it goes before the participle at the end. ~ 她还没读那封信。 ~ She hasn't read the letter yet.
o 他没有兄弟姐妹。 | Er hat keine Geschwister. # Geschwister 是复数，前面没有冠词，用 keine。 ~ Geschwister is plural with no article, so keine. ~ He has no brothers or sisters.
o 我们明天不来。 | Wir kommen morgen nicht. # 否定整句：nicht 放在句末。 ~ Negating the whole sentence: nicht goes at the end. ~ We're not coming tomorrow.
f Ich habe [nicht] Hunger. | keinen | 我不饿。 | I'm not hungry. # Hunger 前没有冠词，用 kein 否定；der Hunger 第四格是 keinen。 ~ Hunger has no article, so it is negated with kein; der Hunger in the accusative is keinen.
f Ich verstehe [keine] die Frage. | nicht | 我不明白这个问题。 | I don't understand the question. # die Frage 带定冠词，只能用 nicht 否定。 ~ die Frage has a definite article, so only nicht can negate it.
`);
})();
