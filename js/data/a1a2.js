/* A1 and A2 units: the basics below B1. Short, simple sentences; fewer typed translations (lesson.js).
   Same line format as js/data/dsl.js, with the English written next to the Chinese (as in topics.js):
     c, i:     … # <Chinese explanation> ~ <English explanation> ~ <Chinese meaning> ~ <English meaning>
     c adds:   ! <why wrong option 1> | <2> | <3> ! <the same in English>   (go to G.WHY / ex.en.w)
     o:        … # <Chinese explanation> ~ <English explanation> ~ <English prompt>
     m:        … # <Chinese explanation> ~ <English explanation>
     f, p:     meanings in the | fields (as in fix.js / texts.js); # <Chinese explanation> ~ <English explanation>
   Grammar pages in English: js/data/en/a1a2.js. Written for this app. */
(function () {
  'use strict';
  var U = window.GRAMMATIK_UNITS = window.GRAMMATIK_UNITS || [];
  function ex(de, zh) { return '<div class="ex"><p lang="de">' + de + '</p>' + (zh ? '<p class="zh">' + zh + '</p>' : '') + '</div>'; }
  function unit(u, text) {
    var list = G.dsl.parse(text);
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
      if (x.t === 'o') x.en.zh = p[2];
      else if (x.t === 'f' || x.t === 'p') { x.en.zh = x.enZh; x.en.s = x.enZh; }
      else if (x.t !== 'm') { x.zh = p[2]; x.en.zh = p[3]; x.en.s = p[3]; }
      if (x.enW) { x.en.w = x.enW; delete x.enW; }
      delete x.enZh;
    });
    u.ex = list;
    U.push(u);
  }

  /* ================= A1 ================= */

  unit({
    id: 'a1-praesens', level: 'A1', n: 1, icon: 'chat',
    title: 'Verben im Präsens', zh: '现在时：sein, haben 和动词变位',
    tip:
      '<h4>规则动词：词干 + 词尾</h4>' +
      '<div class="tbl"><table><tr><th></th><th>wohnen</th><th>sein</th><th>haben</th></tr>' +
      '<tr><td>ich</td><td>wohn<b class="k">e</b></td><td>bin</td><td>habe</td></tr>' +
      '<tr><td>du</td><td>wohn<b class="k">st</b></td><td>bist</td><td>hast</td></tr>' +
      '<tr><td>er/sie/es</td><td>wohn<b class="k">t</b></td><td>ist</td><td>hat</td></tr>' +
      '<tr><td>wir</td><td>wohn<b class="k">en</b></td><td>sind</td><td>haben</td></tr>' +
      '<tr><td>ihr</td><td>wohn<b class="k">t</b></td><td>seid</td><td>habt</td></tr>' +
      '<tr><td>sie/Sie</td><td>wohn<b class="k">en</b></td><td>sind</td><td>haben</td></tr></table></div>' +
      '<ul><li>词干以 -t/-d 结尾，du、er、ihr 前加 -e-：<i>du arbeit<b class="k">e</b>st, er find<b class="k">e</b>t</i>。</li>' +
      '<li>词干以 -s/-ß/-z 结尾，du 只加 -t：<i>du heißt, du tanzt</i>。</li></ul>' +
      '<h4>换元音的动词（只在 du 和 er/sie/es）</h4>' +
      '<p>e → i：<i>sprechen → du sprichst, er spricht</i>（geben, nehmen, essen, treffen）<br>' +
      'e → ie：<i>sehen → du siehst, er sieht</i>（lesen）<br>' +
      'a → ä：<i>fahren → du fährst, er fährt</i>（schlafen, laufen → läuft）</p>' +
      '<h4>语序：动词在第二位</h4>' +
      ex('Ich <b class="k">wohne</b> in Wien. → Heute <b class="k">wohne</b> ich in Wien.', '第一位可以是主语，也可以是时间等其他成分') +
      '<p>特殊疑问句：疑问词 + 动词：<i>Wo <b>wohnst</b> du?</i>　一般疑问句：动词在第一位：<i><b>Wohnst</b> du in Wien?</i></p>'
  }, `
c Ich ___ aus China. | komme | kommst | kommt | kommen # 主语 ich → 词尾 -e。 ~ Subject ich → ending -e. ~ 我来自中国。 ~ I come from China. ! kommst 是 du 的形式。 | kommt 是 er/sie/es 或 ihr 的形式。 | kommen 是 wir、sie 或 Sie 的形式。 ! kommst is the du form. | kommt is the er/sie/es or ihr form. | kommen is the wir, sie or Sie form.
c Du ___ sehr gut Deutsch. | sprichst | sprechst | spricht | sprecht # sprechen 在 du 和 er 形式里 e 变 i：du sprichst。 ~ sprechen changes e to i in the du and er forms: du sprichst. ~ 你德语说得很好。 ~ You speak German very well. ! sprechen 在 du 形式里要变成 i，sprechst 不存在。 | spricht 是 er/sie/es 的形式。 | sprecht 是 ihr 的形式。 ! sprechen changes to i in the du form; sprechst does not exist. | spricht is the er/sie/es form. | sprecht is the ihr form.
c Wir ___ heute keine Zeit. | haben | hat | habt | hast # haben：wir haben。 ~ haben: wir haben. ~ 我们今天没有时间。 ~ We don't have time today. ! hat 是 er/sie/es 的形式。 | habt 是 ihr 的形式。 | hast 是 du 的形式。 ! hat is the er/sie/es form. | habt is the ihr form. | hast is the du form.
c ___ du müde? | Bist | Ist | Sind | Seid # sein：du bist。一般疑问句动词在第一位。 ~ sein: du bist. In a yes/no question the verb comes first. ~ 你累了吗？ ~ Are you tired? ! ist 是 er/sie/es 的形式。 | sind 是 wir、sie 或 Sie 的形式。 | seid 是 ihr 的形式。 ! ist is the er/sie/es form. | sind is the wir, sie or Sie form. | seid is the ihr form.
c Er ___ jeden Tag mit dem Bus. | fährt | fahrt | fahrst | fähret # fahren 在 du 和 er 形式里 a 变 ä：er fährt。 ~ fahren changes a to ä in the du and er forms: er fährt. ~ 他每天坐公交车。 ~ He goes by bus every day. ! fahrt 是 ihr 的形式；er 的形式要变成 ä。 | fahrst 不存在：du 的形式是 fährst。 | er 的词尾是 -t，前面不加 -e-。 ! fahrt is the ihr form; the er form needs ä. | fahrst does not exist: the du form is fährst. | The er ending is -t, with no -e- before it.
c Wie ___ du? – Ich heiße Lina. | heißt | heißst | heiße | heißen # 词干以 -ß 结尾，du 只加 -t：du heißt。 ~ The stem ends in -ß, so du only adds -t: du heißt. ~ 你叫什么名字？——我叫莉娜。 ~ What's your name? – My name is Lina. ! 词干以 -ß 结尾时，du 只加 -t，不写 -st。 | heiße 是 ich 的形式。 | heißen 是 wir、sie 或 Sie 的形式。 ! When the stem ends in -ß, du only adds -t, not -st. | heiße is the ich form. | heißen is the wir, sie or Sie form.
c Meine Schwester ___ in einer Bank. | arbeitet | arbeit | arbeitt | arbeiten # 词干 arbeit- 以 -t 结尾，先加 -e- 再加 -t：arbeitet。 ~ The stem arbeit- ends in -t, so add -e- before -t: arbeitet. ~ 我姐姐在银行工作。 ~ My sister works in a bank. ! arbeit 只是词干，缺少词尾。 | 词干以 -t 结尾时要先加 -e-。 | arbeiten 是复数形式；meine Schwester 是单数。 ! arbeit is only the stem, without an ending. | When the stem ends in -t, add -e- first. | arbeiten is a plural form; meine Schwester is singular.
c ___ Sie Herr Wagner? | Sind | Ist | Bist | Seid # 尊称 Sie 和复数一样：Sie sind。 ~ Polite Sie takes the plural form: Sie sind. ~ 您是瓦格纳先生吗？ ~ Are you Mr Wagner? ! ist 用于 er/sie/es，不用于尊称 Sie。 | bist 用于 du。 | seid 用于 ihr。 ! ist is for er/sie/es, not for polite Sie. | bist is for du. | seid is for ihr.
c Wo ___ ihr? | wohnt | wohnen | wohnst | wohne # ihr → 词尾 -t：ihr wohnt。 ~ ihr → ending -t: ihr wohnt. ~ 你们住在哪儿？ ~ Where do you (all) live? ! wohnen 是 wir、sie 或 Sie 的形式。 | wohnst 是 du 的形式。 | wohne 是 ich 的形式。 ! wohnen is the wir, sie or Sie form. | wohnst is the du form. | wohne is the ich form.
c ___ wohnst du? – In Berlin. | Wo | Wer | Was | Wann # 回答是地点，问“在哪儿”用 wo。 ~ The answer is a place, so the question word is wo 'where'. ~ 你住在哪儿？——在柏林。 ~ Where do you live? – In Berlin. ! wer 问人。 | was 问事物。 | wann 问时间。 ! wer asks about a person. | was asks about a thing. | wann asks about time.
c Heute ___ ich Pizza. | esse | isst | esst | essen # heute 在第一位，动词紧跟在第二位，主语 ich 放到动词后面。 ~ heute is in first position, the verb comes second and the subject ich follows it. ~ 今天我吃比萨。 ~ Today I'm eating pizza. ! isst 是 du 和 er 的形式。 | esst 是 ihr 的形式。 | essen 是复数形式。 ! isst is the du and er form. | esst is the ihr form. | essen is a plural form.
c Am Wochenende ___ wir oft Freunde. | treffen | trefft | trifft | triffst # 主语 wir → treffen；动词在第二位。 ~ Subject wir → treffen; the verb is in second position. ~ 周末我们常和朋友见面。 ~ At the weekend we often meet friends. ! trefft 是 ihr 的形式。 | trifft 是 er/sie/es 的形式。 | triffst 是 du 的形式。 ! trefft is the ihr form. | trifft is the er/sie/es form. | triffst is the du form.
c ___? | Kommst du morgen | Du kommst morgen | Morgen du kommst | Kommst morgen du # 一般疑问句：动词在第一位，主语紧跟在后面。 ~ Yes/no question: the verb comes first and the subject right after it. ~ 你明天来吗？ ~ Are you coming tomorrow? ! 这是陈述句语序；一般疑问句要把动词放在第一位。 | 主句里动词要在第二位，morgen 后面应该直接是动词。 | 主语 du 要紧跟在动词后面。 ! This is statement order; a yes/no question puts the verb first. | In a main clause the verb is second, so it must come right after morgen. | The subject du must come right after the verb.
i Ich ___ Student. | bin | sein # sein：ich bin。 ~ sein: ich bin. ~ 我是大学生。 ~ I'm a student.
i Mein Bruder ___ zwei Kinder. | hat | haben # haben：er hat（不是 habt）。 ~ haben: er hat (not habt). ~ 我哥哥有两个孩子。 ~ My brother has two children.
i ___ du gern Bücher? | Liest | lesen # lesen：e 变 ie；词干 les- 以 -s 结尾，du 只加 -t：du liest。 ~ lesen: e becomes ie; the stem les- ends in -s, so du only adds -t: du liest. ~ 你喜欢看书吗？ ~ Do you like reading books?
i Er ___ das Auto. | nimmt | nehmen # nehmen 不规则：du nimmst, er nimmt。 ~ nehmen is irregular: du nimmst, er nimmt. ~ 他开车去。 ~ He takes the car.
i Was ___ ihr am Abend? | macht | machen # ihr → 词尾 -t：ihr macht。 ~ ihr → ending -t: ihr macht. ~ 你们晚上做什么？ ~ What are you doing in the evening?
i Das Kind ___ noch. | schläft | schlafen # schlafen：a 变 ä：es schläft。 ~ schlafen: a becomes ä: es schläft. ~ 孩子还在睡觉。 ~ The child is still asleep.
i Wann ___ der Kurs? | beginnt | beginnen # 疑问词 wann 在第一位，动词第二位；der Kurs = er → beginnt。 ~ The question word wann is first, the verb second; der Kurs = er → beginnt. ~ 课什么时候开始？ ~ When does the course start?
o 我叫安娜。 | Ich heiße Anna. # heißen：ich heiße。 ~ heißen: ich heiße. ~ My name is Anna.
o 你住在哪儿？ | Wo wohnst du? # 疑问词 + 动词 + 主语。 ~ Question word + verb + subject. ~ Where do you live?
o 今天我们工作。 | Heute arbeiten wir. | Wir arbeiten heute. # heute 在前面时，动词仍在第二位，主语放到后面。 ~ With heute in front the verb stays second and the subject moves after it. ~ Today we're working.
m Infinitiv ↔ er/sie/es | sprechen=spricht;fahren=fährt;sehen=sieht;nehmen=nimmt;sein=ist # 这些动词在 du 和 er/sie/es 形式里换元音；sein 完全不规则。 ~ These verbs change their vowel in the du and er/sie/es forms; sein is completely irregular.
f Du [arbeitst] heute lange. | arbeitest | 你今天工作到很晚。 | You're working late today. # 词干以 -t 结尾，du 的形式要加 -e-：du arbeitest。 ~ The stem ends in -t, so the du form adds -e-: du arbeitest.
f Wir [ist] heute zu Hause. | sind | 我们今天在家。 | We're at home today. # sein：wir sind；ist 只用于 er/sie/es。 ~ sein: wir sind; ist is only for er/sie/es.
p Hallo, ich ___{heißen} Tom und ___{kommen} aus England. Ich ___{sein} 25 Jahre alt. Meine Freundin ___{sprechen} gut Deutsch, aber ich ___{lernen} noch. | heiße / komme / bin / spricht / lerne | 你好，我叫汤姆，来自英国。我 25 岁。我女朋友德语说得很好，但我还在学。 | Hello, my name is Tom and I come from England. I'm 25. My girlfriend speaks German well, but I'm still learning. # ich → -e：heiße, komme, lerne；sein → bin；sprechen 在 er/sie 形式里 e 变 i：spricht。 ~ ich → -e: heiße, komme, lerne; sein → bin; sprechen changes e to i for er/sie: spricht.
p Was ___{machen} du am Wochenende? – Am Samstag ___{schlafen} ich lange. Dann ___{lesen} ich ein Buch. Mein Mann ___{fahren} Fahrrad. | machst / schlafe / lese / fährt | 你周末做什么？——周六我睡懒觉。然后我看一本书。我丈夫骑自行车。 | What do you do at the weekend? – On Saturday I sleep late. Then I read a book. My husband goes cycling. # du → machst；ich 的形式不换元音：schlafe, lese；er 的形式换元音：fährt。 ~ du → machst; the ich form never changes the vowel: schlafe, lese; the er form does: fährt.
`);

  unit({
    id: 'a1-artikel', level: 'A1', n: 2, icon: 'tag',
    title: 'Artikel & Nomen', zh: '名词的性、冠词、复数；nicht 还是 kein',
    tip:
      '<h4>三个性</h4>' +
      '<div class="tbl"><table><tr><th></th><th>定冠词</th><th>不定冠词</th><th>否定</th></tr>' +
      '<tr><td class="nw">阳性</td><td>der Tisch</td><td>ein Tisch</td><td>kein Tisch</td></tr>' +
      '<tr><td class="nw">阴性</td><td>die Lampe</td><td>eine Lampe</td><td>keine Lampe</td></tr>' +
      '<tr><td class="nw">中性</td><td>das Buch</td><td>ein Buch</td><td>kein Buch</td></tr>' +
      '<tr><td class="nw">复数</td><td>die Bücher</td><td>– Bücher</td><td>keine Bücher</td></tr></table></div>' +
      '<p>名词要和冠词一起记。几条可靠的规律：</p>' +
      '<ul><li><b>die</b>：-ung, -heit, -keit, -ion, -schaft（<i>die Zeitung, die Information</i>）</li>' +
      '<li><b>das</b>：-chen, -lein（<i>das Mädchen, das Brötchen</i>）</li>' +
      '<li><b>der</b>：星期、月份、季节（<i>der Montag, der Mai</i>）</li></ul>' +
      '<h4>复数</h4>' +
      '<p>复数的冠词都是 <b>die</b>。词尾有五种：-e（Tag → Tage）、-(e)n（Frau → Frauen）、-er + 变音（Buch → Bücher）、-s（Auto → Autos）、不变（Zimmer → Zimmer），有时加变音（Stuhl → Stühle）。</p>' +
      '<h4>nicht 还是 kein</h4>' +
      '<ul><li>名词前是 <b>ein</b> 或没有冠词 → 用 <b>kein</b>：<i>Ich habe kein Auto. Wir haben keine Kinder.</i></li>' +
      '<li>名词带 der/die/das 或 mein 等，或否定的不是名词 → 用 <b>nicht</b>：<i>Das ist nicht der Bus nach Köln.</i></li></ul>'
  }, `
c ___ Lampe ist neu. | Die | Der | Das | Den # Lampe 是阴性：die Lampe。 ~ Lampe is feminine: die Lampe. ~ 这盏灯是新的。 ~ The lamp is new. ! der 用于阳性；Lampe 是阴性。 | das 用于中性；Lampe 是阴性。 | den 是阳性第四格。 ! der is for masculine nouns; Lampe is feminine. | das is for neuter nouns; Lampe is feminine. | den is masculine accusative.
c Das ist ___ Tisch. | ein | eine | einen | einer # Tisch 是阳性；Das ist … 后面是第一格：ein Tisch。 ~ Tisch is masculine; after Das ist … comes the nominative: ein Tisch. ~ 这是一张桌子。 ~ This is a table. ! eine 用于阴性；Tisch 是阳性。 | einen 是阳性第四格；Das ist … 后面用第一格。 | einer 是阴性第三格的形式。 ! eine is for feminine nouns; Tisch is masculine. | einen is masculine accusative; Das ist … takes the nominative. | einer is a feminine dative form.
c ___ Zeitung liegt auf dem Tisch. | Die | Der | Das | Ein # 以 -ung 结尾的名词都是阴性。 ~ Nouns ending in -ung are always feminine. ~ 报纸放在桌子上。 ~ The newspaper is on the table. ! -ung 结尾的名词是阴性，不用 der。 | -ung 结尾的名词是阴性，不用 das。 | 阴性的不定冠词是 eine，不是 ein。 ! Nouns in -ung are feminine, not der. | Nouns in -ung are feminine, not das. | The feminine indefinite article is eine, not ein.
c ___ Mädchen spielt im Garten. | Das | Die | Der | Den # 以 -chen 结尾的名词都是中性，哪怕指女孩。 ~ Nouns ending in -chen are always neuter, even when they mean a girl. ~ 女孩在花园里玩。 ~ The girl is playing in the garden. ! 虽然指女孩，-chen 结尾的名词总是中性。 | der 用于阳性。 | den 是第四格；这里是主语。 ! Although it means a girl, a noun in -chen is always neuter. | der is for masculine nouns. | den is accusative; this is the subject.
c Ich habe zwei ___. | Kinder | Kinds | Kindern | Kinde # Kind 的复数加 -er：die Kinder。 ~ Kind forms its plural with -er: die Kinder. ~ 我有两个孩子。 ~ I have two children. ! Kinds 是第二格单数（des Kindes / Kinds）。 | Kindern 是第三格复数。 | Kinde 不是复数形式。 ! Kinds is genitive singular (des Kindes / Kinds). | Kindern is the dative plural. | Kinde is not a plural form.
c Die ___ sind teuer. | Bücher | Buchs | Buche | Büchen # Buch 的复数：加 -er 并变音 → Bücher。 ~ Plural of Buch: add -er and an umlaut → Bücher. ~ 这些书很贵。 ~ The books are expensive. ! Buchs 是第二格单数。 | Buche 是另一个词（山毛榉），不是 Buch 的复数。 | Büchen 不存在：复数是 Bücher，第三格是 Büchern。 ! Buchs is genitive singular. | Buche is another word (beech tree), not the plural of Buch. | Büchen does not exist: the plural is Bücher, dative Büchern.
c Das ist ___ Problem. | kein | keine | nicht | keinen # Problem 是中性；ein Problem 的否定是 kein Problem。 ~ Problem is neuter; the negative of ein Problem is kein Problem. ~ 这不是问题。 ~ That's no problem. ! Problem 是中性，keine 用于阴性和复数。 | 带 ein 或没有冠词的名词用 kein 否定，不用 nicht。 | keinen 是阳性第四格。 ! Problem is neuter; keine is for feminine and plural nouns. | A noun with ein or no article is negated with kein, not nicht. | keinen is masculine accusative.
c Das ist ___ der Bus nach Köln. | nicht | kein | keine | keinen # der Bus 带定冠词，只能用 nicht 否定。 ~ der Bus has a definite article, so only nicht can negate it. ~ 这不是去科隆的公交车。 ~ That's not the bus to Cologne. ! kein 不能和定冠词 der 一起用。 | keine 也不能和定冠词一起用。 | keinen 不能和 der 一起用，而且是第四格。 ! kein cannot go with the definite article der. | keine cannot go with a definite article either. | keinen cannot go with der, and it is accusative.
c ___ Hund heißt Bello. | Der | Die | Das | Den # Hund 是阳性；主语用第一格：der Hund。 ~ Hund is masculine; the subject is nominative: der Hund. ~ 这只狗叫贝洛。 ~ The dog is called Bello. ! die 用于阴性和复数。 | das 用于中性。 | den 是第四格；这里 Hund 是主语。 ! die is for feminine and plural nouns. | das is for neuter nouns. | den is accusative; here Hund is the subject.
c Hier sind keine ___. | Stühle | Stuhls | Stuhle | Stühlen # Stuhl 的复数：加 -e 并变音 → Stühle。 ~ Plural of Stuhl: add -e and an umlaut → Stühle. ~ 这里没有椅子。 ~ There are no chairs here. ! Stuhls 是第二格单数。 | 复数要变音：Stühle。 | Stühlen 是第三格复数。 ! Stuhls is genitive singular. | The plural needs an umlaut: Stühle. | Stühlen is the dative plural.
c Ist das ein Handy? – Nein, das ist ___ Handy, das ist ein Radio. | kein | keine | nicht | keiner # ein Handy 的否定是 kein Handy；Handy 是中性。 ~ The negative of ein Handy is kein Handy; Handy is neuter. ~ 这是手机吗？——不，这不是手机，是收音机。 ~ Is that a mobile phone? – No, it's not a phone, it's a radio. ! Handy 是中性，keine 用于阴性和复数。 | 带 ein 的名词用 kein 否定，不用 nicht。 | keiner 是代词形式，不能放在名词前。 ! Handy is neuter; keine is for feminine and plural nouns. | A noun with ein is negated with kein, not nicht. | keiner is a pronoun form and cannot stand before a noun.
i ___ Information ist wichtig. | Die | der / die / das # 以 -ion 结尾的名词都是阴性。 ~ Nouns ending in -ion are always feminine. ~ 这个信息很重要。 ~ The information is important.
i ___ Brötchen ist frisch. | Das | der / die / das # 以 -chen 结尾的名词都是中性。 ~ Nouns ending in -chen are always neuter. ~ 小面包是新鲜的。 ~ The bread roll is fresh.
i Das ist ___ Frau Müller, das ist Frau Schmidt. | nicht | nicht / kein # 人名前没有冠词 ein，用 nicht 否定。 ~ A name has no ein in front, so it is negated with nicht. ~ 这不是米勒女士，这是施密特女士。 ~ That's not Ms Müller, that's Ms Schmidt.
i Ich habe ___ Fragen. | keine | kein # Fragen 是复数，没有冠词 → keine。 ~ Fragen is plural with no article → keine. ~ 我没有问题。 ~ I have no questions.
i Die zwei ___ wohnen in Hamburg. | Brüder | Bruder # Bruder 的复数只加变音：die Brüder。 ~ The plural of Bruder only adds an umlaut: die Brüder. ~ 这两兄弟住在汉堡。 ~ The two brothers live in Hamburg.
i In der Stadt gibt es viele ___. | Autos | Auto # 外来词 Auto 的复数加 -s：Autos。 ~ The loanword Auto forms its plural with -s: Autos. ~ 城里有很多汽车。 ~ There are a lot of cars in the city.
i Das ist ___ Uhr. | eine | ein # Uhr 是阴性：eine Uhr。 ~ Uhr is feminine: eine Uhr. ~ 这是一块手表。 ~ This is a watch.
o 这是一本书。 | Das ist ein Buch. # Buch 是中性：ein Buch。 ~ Buch is neuter: ein Buch. ~ This is a book.
o 我没有车。 | Ich habe kein Auto. # ein Auto → kein Auto。 ~ ein Auto → kein Auto. ~ I don't have a car.
o 孩子们在哪儿？ | Wo sind die Kinder? # 复数的冠词是 die，动词用复数 sind。 ~ The plural article is die, and the verb is plural: sind. ~ Where are the children?
m Singular ↔ Plural | das Buch=die Bücher;der Stuhl=die Stühle;das Kind=die Kinder;die Frau=die Frauen;das Auto=die Autos # 复数的冠词都是 die；词尾要和名词一起记。 ~ Every plural takes die; learn the ending together with the noun.
f Wir haben [nicht] Kinder. | keine | 我们没有孩子。 | We don't have any children. # Kinder 前没有冠词，用 kein 否定；复数是 keine。 ~ Kinder has no article, so it is negated with kein; the plural form is keine.
f [Der] Mädchen ist sieben Jahre alt. | Das | 这个女孩七岁。 | The girl is seven years old. # 以 -chen 结尾的名词都是中性：das Mädchen。 ~ Nouns ending in -chen are neuter: das Mädchen.
p Das ist meine Wohnung. ___{der} Küche ist klein, aber ___{der} Wohnzimmer ist groß. Hier steht ___{ein} Sofa, und dort sind zwei ___{Stuhl}. | Die / das / ein / Stühle | 这是我的公寓。厨房很小，但客厅很大。这里有一张沙发，那里有两把椅子。 | This is my flat. The kitchen is small, but the living room is big. Here is a sofa, and over there are two chairs. # die Küche（阴性）；das Wohnzimmer（中性，Zimmer 是中性）；ein Sofa（中性）；Stuhl 的复数 Stühle。 ~ die Küche (feminine); das Wohnzimmer (neuter, like Zimmer); ein Sofa (neuter); plural of Stuhl: Stühle.
p In meinem Kurs sind zwölf ___{Person}. ___{der} Lehrerin heißt Frau Berg. Wir haben ___{kein} Buch, wir lernen mit dem Computer. ___{der} Kurs ist am Montag. | Personen / Die / kein / Der | 我的班上有十二个人。女老师叫伯格女士。我们没有课本，我们用电脑学习。课在星期一。 | There are twelve people in my course. The teacher is called Ms Berg. We don't have a book, we learn with the computer. The course is on Monday. # Person 的复数 Personen；Lehrerin 是阴性；Buch 中性 → kein Buch；Kurs 阳性 → der Kurs。 ~ Plural of Person: Personen; Lehrerin is feminine; Buch is neuter → kein Buch; Kurs is masculine → der Kurs.
`);

  unit({
    id: 'a1-akkusativ', level: 'A1', n: 3, icon: 'target',
    title: 'Akkusativ & Possessivartikel', zh: '第四格、人称代词和物主冠词',
    tip:
      '<h4>第四格（宾语）：只有阳性变</h4>' +
      '<div class="tbl"><table><tr><th></th><th>Nom.</th><th>Akk.</th></tr>' +
      '<tr><td class="nw">阳性</td><td>der / ein / kein</td><td>de<b class="k">n</b> / ein<b class="k">en</b> / kein<b class="k">en</b></td></tr>' +
      '<tr><td class="nw">阴性</td><td>die / eine / keine</td><td>die / eine / keine</td></tr>' +
      '<tr><td class="nw">中性</td><td>das / ein / kein</td><td>das / ein / kein</td></tr>' +
      '<tr><td class="nw">复数</td><td>die / – / keine</td><td>die / – / keine</td></tr></table></div>' +
      '<p>haben, brauchen, kaufen, sehen, kennen, suchen 和 <b>es gibt</b> 后面都要第四格：<i>Ich habe <b>einen</b> Bruder. Es gibt <b>einen</b> Park.</i></p>' +
      '<h4>人称代词</h4>' +
      '<div class="tbl"><table><tr><th>Nom.</th><th>Akk.</th><th>Nom.</th><th>Akk.</th></tr><tr><td>ich</td><td>mich</td><td>es</td><td>es</td></tr><tr><td>du</td><td>dich</td><td>wir</td><td>uns</td></tr><tr><td>er</td><td>ihn</td><td>ihr</td><td>euch</td></tr><tr><td>sie</td><td>sie</td><td>sie/Sie</td><td>sie/Sie</td></tr></table></div>' +
      '<h4>物主冠词</h4>' +
      '<p>ich → <b>mein</b>　du → <b>dein</b>　er/es → <b>sein</b>　sie → <b>ihr</b>　wir → <b>unser</b>　ihr → <b>euer</b>　sie → <b>ihr</b>　Sie → <b>Ihr</b></p>' +
      '<p>词尾和 ein / kein 一样：<i>mein Bruder → Ich besuche mein<b class="k">en</b> Bruder. meine Mutter, mein Kind, meine Eltern</i>。</p>' +
      ex('Peter sucht <b>seinen</b> Hund. Maria ruft <b>ihren</b> Vater an.', '“他的”用 sein，“她的”用 ihr，看的是所属的人')
  }, `
c Ich habe ___ Bruder. | einen | ein | eine | einem # haben 后面要第四格；Bruder 是阳性 → einen。 ~ haben takes the accusative; Bruder is masculine → einen. ~ 我有一个哥哥。 ~ I have a brother. ! ein 是阳性第一格；haben 后面要第四格。 | eine 用于阴性。 | einem 是第三格。 ! ein is masculine nominative; haben needs the accusative. | eine is for feminine nouns. | einem is dative.
c Siehst du ___ Mann dort? | den | der | dem | des # Mann 是宾语，阳性第四格 → den。 ~ Mann is the object: masculine accusative → den. ~ 你看到那边那个男人了吗？ ~ Do you see the man over there? ! der 是第一格；这里 Mann 是宾语。 | dem 是第三格。 | des 是第二格。 ! der is nominative; here Mann is the object. | dem is dative. | des is genitive.
c Wir brauchen ___ Tisch. | keinen | kein | keine | nicht # brauchen 要第四格；Tisch 阳性 → keinen。 ~ brauchen takes the accusative; Tisch is masculine → keinen. ~ 我们不需要桌子。 ~ We don't need a table. ! kein 是阳性第一格；brauchen 后面要第四格 keinen。 | keine 用于阴性和复数。 | 没有冠词的名词用 kein 否定，不用 nicht。 ! kein is masculine nominative; brauchen needs the accusative keinen. | keine is for feminine and plural nouns. | A noun without an article is negated with kein, not nicht.
c Kennst du Paul? – Ja, ich kenne ___ gut. | ihn | er | ihm | sie # Paul 是宾语：er → 第四格 ihn。 ~ Paul is the object: er → accusative ihn. ~ 你认识保罗吗？——认识，我跟他很熟。 ~ Do you know Paul? – Yes, I know him well. ! er 是主语形式。 | ihm 是第三格。 | sie 指女性或复数。 ! er is the subject form. | ihm is dative. | sie refers to a woman or to several people.
c Anna, ich vermisse ___. | dich | du | dir | dein # vermissen 要第四格：du → dich。 ~ vermissen takes the accusative: du → dich. ~ 安娜，我想你。 ~ Anna, I miss you. ! du 是主语形式。 | dir 是第三格。 | dein 是物主冠词“你的”，后面要接名词。 ! du is the subject form. | dir is dative. | dein is the possessive 'your' and needs a noun after it.
c Das ist ___ Mutter. | meine | mein | meinen | meiner # Mutter 是阴性：meine Mutter。 ~ Mutter is feminine: meine Mutter. ~ 这是我妈妈。 ~ This is my mother. ! mein 用于阳性和中性。 | meinen 是阳性第四格。 | meiner 是阴性第三格。 ! mein is for masculine and neuter nouns. | meinen is masculine accusative. | meiner is feminine dative.
c Peter sucht ___ Hund. | seinen | sein | ihren | seine # Peter 是男性 → sein；Hund 阳性第四格 → seinen。 ~ Peter is a man → sein; Hund is masculine accusative → seinen. ~ 彼得在找他的狗。 ~ Peter is looking for his dog. ! sein 缺少阳性第四格词尾 -en。 | ihren 是“她的”，Peter 是男性。 | seine 用于阴性和复数，Hund 是阳性单数。 ! sein lacks the masculine accusative ending -en. | ihren means 'her'; Peter is a man. | seine is for feminine and plural nouns; Hund is masculine singular.
c Maria ruft ___ Vater an. | ihren | seinen | ihr | ihre # Maria 是女性 → ihr；Vater 阳性第四格 → ihren。 ~ Maria is a woman → ihr; Vater is masculine accusative → ihren. ~ 玛丽亚给她父亲打电话。 ~ Maria calls her father. ! seinen 是“他的”；Maria 是女性。 | ihr 缺少阳性第四格词尾 -en。 | ihre 用于阴性和复数。 ! seinen means 'his'; Maria is a woman. | ihr lacks the masculine accusative ending -en. | ihre is for feminine and plural nouns.
c Wo ist euer Lehrer? – ___ Lehrer ist krank. | Unser | Unseren | Euer | Unsere # 回答“我们的”→ unser；Lehrer 是主语，第一格。 ~ The answer means 'our' → unser; Lehrer is the subject, nominative. ~ 你们的老师在哪儿？——我们的老师病了。 ~ Where is your teacher? – Our teacher is ill. ! unseren 是第四格；这里是主语。 | euer 是“你们的”，回答时要说“我们的”。 | unsere 用于阴性和复数。 ! unseren is accusative; this is the subject. | euer means 'your'; the answer needs 'our'. | unsere is for feminine and plural nouns.
c Gibt es hier ___ Supermarkt? | einen | ein | eine | einem # es gibt 后面要第四格；Supermarkt 阳性 → einen。 ~ es gibt takes the accusative; Supermarkt is masculine → einen. ~ 这附近有超市吗？ ~ Is there a supermarket here? ! ein 是阳性第一格；es gibt 要第四格。 | eine 用于阴性。 | einem 是第三格。 ! ein is masculine nominative; es gibt needs the accusative. | eine is for feminine nouns. | einem is dative.
c Wir besuchen ___ morgen. | dich | du | dir | dein # besuchen 要第四格：du → dich。 ~ besuchen takes the accusative: du → dich. ~ 我们明天去看你。 ~ We'll visit you tomorrow. ! du 是主语形式。 | dir 是第三格。 | dein 是物主冠词，后面要接名词。 ! du is the subject form. | dir is dative. | dein is a possessive and needs a noun after it.
i Ich kaufe ___ Apfel. | einen | ein # Apfel 是阳性，kaufen 要第四格 → einen。 ~ Apfel is masculine and kaufen takes the accusative → einen. ~ 我买一个苹果。 ~ I'm buying an apple.
i Kennst du ___ Frau dort? | die | der / die / das # Frau 是阴性，第四格和第一格一样：die。 ~ Frau is feminine; its accusative is the same as the nominative: die. ~ 你认识那边那位女士吗？ ~ Do you know the woman over there?
i Wo ist Lisa? Ich sehe ___ nicht. | sie | Lisa # Lisa 是女性：sie（第四格也是 sie）。 ~ Lisa is a woman: sie (also sie in the accusative). ~ 莉莎在哪儿？我没看到她。 ~ Where is Lisa? I can't see her.
i Ich rufe ___ später an. | dich | du # anrufen 要第四格：du → dich。 ~ anrufen takes the accusative: du → dich. ~ 我稍后给你打电话。 ~ I'll call you later.
i Wie ist ___ Name, Frau Klein? | Ihr | Sie # 尊称 Sie 的物主冠词是大写的 Ihr。 ~ The possessive for polite Sie is capitalised Ihr. ~ 您叫什么名字，克莱因女士？ ~ What is your name, Ms Klein?
i Wir besuchen ___ Großeltern. | unsere | unser # Großeltern 是复数，第四格 → unsere。 ~ Großeltern is plural, accusative → unsere. ~ 我们去看望祖父母。 ~ We're visiting our grandparents.
i Ist das ___ Auto, Kinder? | euer | ihr # 对 ihr 说“你们的”→ euer；Auto 中性，没有词尾。 ~ 'Your' for ihr is euer; Auto is neuter, so no ending. ~ 孩子们，这是你们的车吗？ ~ Is that your car, children?
o 我需要一支笔。 | Ich brauche einen Stift. # brauchen + 第四格，Stift 阳性 → einen。 ~ brauchen + accusative; Stift is masculine → einen. ~ I need a pen.
o 我不认识他。 | Ich kenne ihn nicht. # er → 第四格 ihn；nicht 放在句末。 ~ er → accusative ihn; nicht goes at the end. ~ I don't know him.
o 这是我哥哥。 | Das ist mein Bruder. # Das ist … 后面是第一格：mein Bruder。 ~ Das ist … takes the nominative: mein Bruder. ~ This is my brother.
m Nominativ ↔ Akkusativ | ich=mich;du=dich;er=ihn;wir=uns;ihr=euch # 人称代词做宾语时用第四格；sie、es、Sie 不变。 ~ Personal pronouns as objects take the accusative; sie, es and Sie stay the same.
f Ich habe [ein] Hund. | einen | 我有一条狗。 | I have a dog. # haben 要第四格；Hund 阳性 → einen。 ~ haben takes the accusative; Hund is masculine → einen.
f Ich verstehe [du] nicht. | dich | 我不明白你的意思。 | I don't understand you. # verstehen 要第四格：du → dich。 ~ verstehen takes the accusative: du → dich.
p Ich habe ___{ein} Bruder und ___{ein} Schwester. ___{mein} Bruder heißt Jan. Er hat ___{ein} Hund. Ich mag ___{er} sehr. | einen / eine / Mein / einen / ihn | 我有一个哥哥和一个姐姐。我哥哥叫扬。他有一条狗。我很喜欢它。 | I have a brother and a sister. My brother is called Jan. He has a dog. I like it a lot. # haben + 第四格：einen Bruder, eine Schwester, einen Hund；Mein Bruder 是主语（第一格）；der Hund → ihn。 ~ haben + accusative: einen Bruder, eine Schwester, einen Hund; Mein Bruder is the subject (nominative); der Hund → ihn.
p Heute kaufe ich ___{ein} Geschenk für ___{mein} Vater. Er braucht ___{ein} Pullover. Kennst du ___{der} Laden am Markt? | ein / meinen / einen / den | 今天我给我爸爸买礼物。他需要一件毛衣。你知道市场旁边那家店吗？ | Today I'm buying a present for my father. He needs a jumper. Do you know the shop by the market? # Geschenk 中性：ein；für 后面要第四格：meinen Vater；brauchen + einen Pullover；kennen + den Laden。 ~ Geschenk is neuter: ein; für takes the accusative: meinen Vater; brauchen + einen Pullover; kennen + den Laden.
`);

  unit({
    id: 'a1-modal', level: 'A1', n: 4, icon: 'key',
    title: 'Modalverben, trennbare Verben, Imperativ', zh: '情态动词、可分动词和命令式',
    tip:
      '<h4>情态动词</h4>' +
      '<div class="tbl"><table><tr><th></th><th>ich / er</th><th>du</th><th>ihr</th></tr><tr><td>können</td><td>kann</td><td>kannst</td><td>könnt</td></tr><tr><td>müssen</td><td>muss</td><td>musst</td><td>müsst</td></tr><tr><td>wollen</td><td>will</td><td>willst</td><td>wollt</td></tr><tr><td>dürfen</td><td>darf</td><td>darfst</td><td>dürft</td></tr><tr><td>sollen</td><td>soll</td><td>sollst</td><td>sollt</td></tr><tr><td>möchten</td><td>möchte</td><td>möchtest</td><td>möchtet</td></tr></table></div>' +
      '<p>ich 和 er 的形式一样，没有词尾；wir、sie、Sie 和不定式一样。情态动词在第二位，另一个动词用不定式放在句末：</p>' +
      ex('Ich <b>kann</b> heute nicht <b>kommen</b>.', '我今天来不了') +
      '<h4>可分动词</h4>' +
      '<p>前缀（an, auf, aus, ein, mit, zu …）在主句里放到句末；和情态动词一起时连写成不定式：</p>' +
      ex('Ich <b>stehe</b> um sieben Uhr <b>auf</b>. Ich <b>muss</b> früh <b>aufstehen</b>.', '我七点起床。我得早起') +
      '<h4>命令式</h4>' +
      '<div class="tbl"><table><tr><th></th><th>kommen</th><th>nehmen</th><th>sein</th></tr>' +
      '<tr><td>du</td><td>Komm!</td><td>Nimm!</td><td>Sei!</td></tr>' +
      '<tr><td>ihr</td><td>Kommt!</td><td>Nehmt!</td><td>Seid!</td></tr>' +
      '<tr><td>Sie</td><td>Kommen Sie!</td><td>Nehmen Sie!</td><td>Seien Sie!</td></tr></table></div>' +
      '<p>du 的命令式：去掉 -st 和 du（e → i 的换音保留，a → ä 不保留：<i>Fahr!</i>）。可分动词的前缀也放到最后：<i>Ruf mich an!</i></p>'
  }, `
c ___ du schwimmen? | Kannst | Kann | Könnt | Können # können：du kannst。 ~ können: du kannst. ~ 你会游泳吗？ ~ Can you swim? ! kann 是 ich 和 er 的形式。 | könnt 是 ihr 的形式。 | können 是 wir、sie 或 Sie 的形式。 ! kann is the ich and er form. | könnt is the ihr form. | können is the wir, sie or Sie form.
c Ich ___ heute arbeiten. | muss | musst | müssen | müsst # müssen：ich muss（没有词尾）。 ~ müssen: ich muss (no ending). ~ 我今天得工作。 ~ I have to work today. ! musst 是 du 的形式。 | müssen 是 wir、sie 或 Sie 的形式。 | müsst 是 ihr 的形式。 ! musst is the du form. | müssen is the wir, sie or Sie form. | müsst is the ihr form.
c Hier ___ man nicht rauchen. | darf | dürft | darfst | dürfen # man 和 er 一样用单数：man darf。 ~ man takes the same form as er: man darf. ~ 这里不许抽烟。 ~ You're not allowed to smoke here. ! dürft 是 ihr 的形式。 | darfst 是 du 的形式。 | dürfen 是复数形式；man 后面用单数。 ! dürft is the ihr form. | darfst is the du form. | dürfen is plural; man takes the singular.
c Ich möchte einen Kaffee ___. | trinken | trinke | trinkt | getrunken # 情态动词后面的动词用不定式，放在句末。 ~ After a modal verb the other verb is an infinitive at the end. ~ 我想喝一杯咖啡。 ~ I'd like a coffee. ! 情态动词已经变位，另一个动词不再变位。 | trinkt 是变位形式，这里要不定式。 | getrunken 是第二分词，用于完成时。 ! The modal is already conjugated, so the other verb is not. | trinkt is conjugated; an infinitive is needed here. | getrunken is the past participle, used in the perfect tense.
c ___. | Ich stehe um sechs Uhr auf | Ich aufstehe um sechs Uhr | Ich stehe auf um sechs Uhr | Ich um sechs Uhr aufstehe # 可分动词变位时前缀放到句末：Ich stehe … auf。 ~ When a separable verb is conjugated its prefix goes to the end: Ich stehe … auf. ~ 我六点起床。 ~ I get up at six o'clock. ! 主句里可分动词要分开，前缀放到最后。 | 前缀 auf 要放在句子最后，时间在它前面。 | 主句里变位动词在第二位，不能放在末尾。 ! In a main clause a separable verb splits and the prefix goes last. | The prefix auf goes at the very end, after the time. | In a main clause the conjugated verb is second, not at the end.
c Kannst du mich morgen ___? | anrufen | rufen an | anrufst | an rufen # 和情态动词一起时，可分动词连写成不定式放在句末。 ~ With a modal verb, the separable verb is one infinitive at the end. ~ 你明天能给我打电话吗？ ~ Can you call me tomorrow? ! 和情态动词一起时不分开：anrufen。 | 情态动词后面不变位，要用不定式。 | 不定式要连写成一个词。 ! With a modal verb it does not split: anrufen. | After a modal verb, use the infinitive, not a conjugated form. | The infinitive is written as one word.
c ___ mir bitte das Salz! | Gib | Gibst | Gebe | Gibt # geben 的 du 命令式：e 变 i，去掉 -st：Gib! ~ The du imperative of geben: e becomes i, drop -st: Gib! ~ 请把盐递给我！ ~ Pass me the salt, please! ! 命令式不加 -st。 | du 的命令式要换成 i，也不加 -e。 | gibt 是陈述句 er 的形式。 ! The imperative has no -st. | The du imperative needs i, and no -e. | gibt is the er form of a statement.
c Kinder, ___ leise! | seid | sind | sei | seien # 对 ihr（Kinder）说的命令式：Seid …! ~ Imperative to ihr (Kinder): Seid …! ~ 孩子们，安静点！ ~ Children, be quiet! ! sind 是陈述句的形式。 | sei 是对 du 的命令。 | seien 用于 Sie：Seien Sie …! ! sind is a statement form. | sei is the command to du. | seien is for Sie: Seien Sie …!
c ___ Sie bitte Platz! | Nehmen | Nimm | Nehmt | Nimmt # Sie 的命令式：不定式 + Sie。 ~ The Sie imperative: infinitive + Sie. ~ 请坐！ ~ Please take a seat! ! nimm 是对 du 的命令。 | nehmt 是对 ihr 的命令。 | nimmt 是陈述句 er 的形式。 ! nimm is the command to du. | nehmt is the command to ihr. | nimmt is the er form of a statement.
c Wann ___ der Film an? | fängt | anfängt | fangt | fängt an # anfangen：前缀 an 已经在句末，动词只写 fängt（a 变 ä）。 ~ anfangen: the prefix an is already at the end, so the verb is just fängt (a → ä). ~ 电影什么时候开始？ ~ When does the film start? ! 前缀 an 已经在句末，前面不能再写一次。 | fangt 缺少变音，是 ihr 的形式。 | an 已经在句末，不能写两次。 ! The prefix an is already at the end; it can't appear twice. | fangt lacks the umlaut and is the ihr form. | an is already at the end; it can't appear twice.
c Ich ___ eine Pizza bestellen. | will | wille | wollt | willst # wollen：ich will（没有词尾）。 ~ wollen: ich will (no ending). ~ 我想点一份比萨。 ~ I want to order a pizza. ! ich will 没有词尾，wille 不存在。 | wollt 是 ihr 的形式。 | willst 是 du 的形式。 ! ich will has no ending; wille does not exist. | wollt is the ihr form. | willst is the du form.
i Wir ___ heute Abend ins Kino gehen. | wollen | wollen # wir → wollen；gehen 用不定式放在句末。 ~ wir → wollen; gehen stays an infinitive at the end. ~ 我们今晚想去看电影。 ~ We want to go to the cinema tonight.
i Er ___ sehr gut kochen. | kann | können # können：er kann。 ~ können: er kann. ~ 他很会做饭。 ~ He can cook very well.
i Ich kaufe im Supermarkt ___. | ein | einkaufen # einkaufen：前缀 ein 放到句末。 ~ einkaufen: the prefix ein goes to the end. ~ 我在超市买东西。 ~ I do my shopping at the supermarket.
i Der Bus ___ um 10 Uhr ab. | fährt | abfahren # abfahren：fahren 变 fährt，ab 在句末。 ~ abfahren: fahren becomes fährt, ab is at the end. ~ 公交车十点开。 ~ The bus leaves at 10 o'clock.
i ___ bitte langsam! | Sprich | sprechen (du) # du 的命令式：e 变 i，去掉 -st：Sprich! ~ The du imperative: e becomes i, drop -st: Sprich! ~ 请说慢点！ ~ Please speak slowly!
i ___ Sie bitte das Formular aus! | Füllen | ausfüllen (Sie) # Sie 的命令式：Füllen Sie … aus! ~ The Sie imperative: Füllen Sie … aus! ~ 请填写这张表！ ~ Please fill in the form!
i Du ___ mehr Obst essen. | sollst | sollen # sollen：du sollst。 ~ sollen: du sollst. ~ 你应该多吃水果。 ~ You should eat more fruit.
o 我会说德语。 | Ich kann Deutsch sprechen. | Ich kann Deutsch. # können + 不定式放句末。 ~ können + infinitive at the end. ~ I can speak German.
o 请您说慢一点！ | Sprechen Sie bitte langsam! | Bitte sprechen Sie langsam! # Sie 的命令式：动词 + Sie。 ~ The Sie imperative: verb + Sie. ~ Please speak slowly!
o 我七点起床。 | Ich stehe um sieben Uhr auf. | Um sieben Uhr stehe ich auf. # aufstehen：前缀 auf 放到句末。 ~ aufstehen: the prefix auf goes to the end. ~ I get up at seven.
m Infinitiv ↔ ich-Form | können=kann;müssen=muss;wollen=will;dürfen=darf;mögen=mag # 情态动词的 ich 和 er 形式相同，没有词尾，多数还换元音。 ~ The ich and er forms of modal verbs are the same, have no ending, and most change their vowel.
f Ich muss heute [arbeite]. | arbeiten | 我今天必须工作。 | I have to work today. # 情态动词后面用不定式：arbeiten。 ~ After a modal verb use the infinitive: arbeiten.
f [Gibst] mir bitte das Buch! | Gib | 请把书给我！ | Please give me the book! # du 的命令式没有 -st：Gib! ~ The du imperative has no -st: Gib!
p Am Samstag ___{können} ich lange schlafen. Um zehn Uhr stehe ich ___{aufstehen}. Dann ___{einkaufen} ich im Supermarkt ein. Am Abend ___{wollen} wir ins Kino gehen. | kann / auf / kaufe / wollen | 星期六我可以睡懒觉。十点我起床。然后我去超市买东西。晚上我们想去看电影。 | On Saturday I can sleep in. I get up at ten. Then I do the shopping at the supermarket. In the evening we want to go to the cinema. # ich kann；aufstehen 的前缀 auf 放句末；einkaufen → kaufe … ein；wir wollen。 ~ ich kann; the prefix auf of aufstehen goes to the end; einkaufen → kaufe … ein; wir wollen.
p Hallo Tim, ___{kommen} bitte um sieben Uhr! ___{mitbringen} bitte Brot mit. Und ___{sein} pünktlich! Du ___{dürfen} auch deine Schwester mitbringen. | komm;komme / bring;bringe / sei / darfst | 你好蒂姆，请七点来！请带点面包。还有，要准时！你也可以带你妹妹来。 | Hi Tim, please come at seven! Please bring some bread. And be on time! You can bring your sister too. # du 的命令式：Komm! Bring … mit! Sei!；dürfen：du darfst。 ~ du imperatives: Komm! Bring … mit! Sei!; dürfen: du darfst.
`);

  /* ================= A2 ================= */

  unit({
    id: 'a2-dativ', level: 'A2', n: 1, icon: 'puzzle',
    title: 'Dativ', zh: '第三格：冠词、代词和第三格动词',
    tip:
      '<h4>第三格的冠词</h4>' +
      '<div class="tbl"><table><tr><th></th><th>定冠词</th><th>ein / mein</th></tr>' +
      '<tr><td class="nw">阳性</td><td>de<b class="k">m</b></td><td>ein<b class="k">em</b></td></tr>' +
      '<tr><td class="nw">阴性</td><td>de<b class="k">r</b></td><td>ein<b class="k">er</b></td></tr>' +
      '<tr><td class="nw">中性</td><td>de<b class="k">m</b></td><td>ein<b class="k">em</b></td></tr>' +
      '<tr><td class="nw">复数</td><td>de<b class="k">n</b> …<b class="k">n</b></td><td>mein<b class="k">en</b> …<b class="k">n</b></td></tr></table></div>' +
      '<p>复数名词再加 -n：<i>den Kinder<b class="k">n</b></i>（以 -s 或 -n 结尾的不加：<i>den Autos</i>）。</p>' +
      '<h4>人称代词</h4>' +
      '<div class="tbl"><table><tr><th>Nom.</th><th>Dat.</th><th>Nom.</th><th>Dat.</th></tr><tr><td>ich</td><td>mir</td><td>es</td><td>ihm</td></tr><tr><td>du</td><td>dir</td><td>wir</td><td>uns</td></tr><tr><td>er</td><td>ihm</td><td>ihr</td><td>euch</td></tr><tr><td>sie</td><td>ihr</td><td>sie/Sie</td><td>ihnen/Ihnen</td></tr></table></div>' +
      '<h4>要第三格的动词</h4>' +
      '<p><b>helfen, danken, gefallen, gehören, schmecken, passen, antworten, gratulieren</b>：<i>Ich helfe <b>dir</b>. Das gefällt <b>mir</b>.</i></p>' +
      '<h4>人 + 物</h4>' +
      ex('Ich gebe <b>dem Kind</b> einen Apfel. Ich schenke <b>meiner Mutter</b> Blumen.', '给谁（第三格）+ 什么（第四格）：geben, schenken, zeigen, bringen')
  }, `
c Ich helfe ___ Mann. | dem | den | der | des # helfen 要第三格；Mann 阳性 → dem。 ~ helfen takes the dative; Mann is masculine → dem. ~ 我帮那个男人。 ~ I'm helping the man. ! den 是第四格；helfen 要第三格。 | der 是阳性第一格。 | des 是第二格。 ! den is accusative; helfen needs the dative. | der is masculine nominative. | des is genitive.
c Das Kleid gefällt ___. | mir | mich | ich | mein # gefallen 要第三格：ich → mir。 ~ gefallen takes the dative: ich → mir. ~ 我喜欢这条裙子。 ~ I like the dress. ! mich 是第四格；gefallen 要第三格。 | ich 是主语形式。 | mein 是物主冠词，后面要接名词。 ! mich is accusative; gefallen needs the dative. | ich is the subject form. | mein is a possessive and needs a noun.
c Ich schenke ___ Freundin ein Buch. | meiner | meine | meinem | meinen # 送给谁 → 第三格；Freundin 阴性 → meiner。 ~ The person you give to is dative; Freundin is feminine → meiner. ~ 我送女朋友一本书。 ~ I'm giving my girlfriend a book. ! meine 是阴性第一格或第四格。 | meinem 是阳性和中性第三格。 | meinen 是阳性第四格。 ! meine is feminine nominative or accusative. | meinem is masculine and neuter dative. | meinen is masculine accusative.
c Gehört das Handy ___? | dir | dich | du | dein # gehören 要第三格：du → dir。 ~ gehören takes the dative: du → dir. ~ 这部手机是你的吗？ ~ Does this phone belong to you? ! dich 是第四格。 | du 是主语形式。 | dein 是物主冠词，后面要接名词。 ! dich is accusative. | du is the subject form. | dein is a possessive and needs a noun.
c Wie geht es ___? | Ihnen | Sie | Ihr | Ihre # Wie geht es …? 要第三格：Sie → Ihnen。 ~ Wie geht es …? takes the dative: Sie → Ihnen. ~ 您好吗？ ~ How are you? ! Sie 是第一格或第四格。 | Ihr 是物主冠词“您的”。 | Ihre 也是物主冠词，后面要接名词。 ! Sie is nominative or accusative. | Ihr is the possessive 'your'. | Ihre is also a possessive and needs a noun.
c Die Oma erzählt ___ Kindern eine Geschichte. | den | die | der | dem # 讲给谁 → 第三格复数：den Kindern。 ~ The listeners are dative plural: den Kindern. ~ 奶奶给孩子们讲故事。 ~ Grandma tells the children a story. ! die 是复数第一格或第四格。 | der 是阴性第三格。 | dem 是单数第三格；Kindern 是复数。 ! die is plural nominative or accusative. | der is feminine dative. | dem is singular dative; Kindern is plural.
c Kannst du ___ helfen? | uns | wir | unser | unsere # helfen 要第三格：wir → uns。 ~ helfen takes the dative: wir → uns. ~ 你能帮我们吗？ ~ Can you help us? ! wir 是主语形式。 | unser 是物主冠词“我们的”。 | unsere 是物主冠词，后面要接名词。 ! wir is the subject form. | unser is the possessive 'our'. | unsere is a possessive and needs a noun.
c Die Suppe schmeckt ___ nicht. | ihm | ihn | er | sein # schmecken 要第三格：er → ihm。 ~ schmecken takes the dative: er → ihm. ~ 他觉得汤不好喝。 ~ He doesn't like the soup. ! ihn 是第四格。 | er 是主语形式。 | sein 是物主冠词，后面要接名词。 ! ihn is accusative. | er is the subject form. | sein is a possessive and needs a noun.
c Zeig ___ bitte das Foto! | mir | mich | ich | meine # 给谁看 → 第三格：mir；das Foto 是第四格。 ~ The person shown something is dative: mir; das Foto is accusative. ~ 请给我看看照片！ ~ Show me the photo, please! ! mich 是第四格；“给我看”要第三格。 | ich 是主语形式。 | meine 是物主冠词，后面要接名词。 ! mich is accusative; 'show me' needs the dative. | ich is the subject form. | meine is a possessive and needs a noun.
c Ich gebe ___ Kind einen Apfel. | dem | das | den | der # 给谁 → 第三格；Kind 中性 → dem。 ~ The receiver is dative; Kind is neuter → dem. ~ 我给孩子一个苹果。 ~ I give the child an apple. ! das 是第一格或第四格。 | den 是阳性第四格。 | der 是阴性第三格；Kind 是中性。 ! das is nominative or accusative. | den is masculine accusative. | der is feminine dative; Kind is neuter.
i Die Schuhe passen ___ nicht. | mir | ich # passen 要第三格：mir。 ~ passen takes the dative: mir. ~ 这双鞋我穿不合适。 ~ The shoes don't fit me.
i Ich gratuliere ___ zum Geburtstag. | dir | du # gratulieren 要第三格：dir。 ~ gratulieren takes the dative: dir. ~ 祝你生日快乐。 ~ Happy birthday to you.
i Wir zeigen ___ Gästen die Stadt. | den | die Gäste # 给谁看 → 第三格复数：den Gästen。 ~ The people shown are dative plural: den Gästen. ~ 我们带客人参观城市。 ~ We're showing the guests the city.
i Der Lehrer antwortet ___ Schülerin. | der | die # antworten 要第三格；Schülerin 阴性 → der。 ~ antworten takes the dative; Schülerin is feminine → der. ~ 老师回答那个女学生。 ~ The teacher answers the student.
i Gehört der Schlüssel ___? | ihnen | sie (Plural) # gehören 要第三格：sie（他们）→ ihnen。 ~ gehören takes the dative: sie (they) → ihnen. ~ 钥匙是他们的吗？ ~ Does the key belong to them?
i Ich kaufe ___ Bruder ein Fahrrad. | meinem | mein # 给谁买 → 第三格；Bruder 阳性 → meinem。 ~ The person you buy for is dative; Bruder is masculine → meinem. ~ 我给我弟弟买一辆自行车。 ~ I'm buying my brother a bike.
i Das Wetter gefällt ___ nicht. | uns | wir # gefallen 要第三格：wir → uns。 ~ gefallen takes the dative: wir → uns. ~ 我们不喜欢这天气。 ~ We don't like the weather.
o 我帮你。 | Ich helfe dir. # helfen + 第三格：dir。 ~ helfen + dative: dir. ~ I'll help you.
o 这辆车是我的。 | Das Auto gehört mir. # gehören + 第三格：mir。 ~ gehören + dative: mir. ~ The car belongs to me.
o 谢谢你！ | Ich danke dir! | Ich danke dir. # danken + 第三格：dir。 ~ danken + dative: dir. ~ Thank you!
m Akkusativ ↔ Dativ | den Mann=dem Mann;die Frau=der Frau;das Kind=dem Kind;die Kinder=den Kindern;ihn=ihm # 第三格：阳性和中性 dem，阴性 der，复数 den + -n。 ~ Dative: masculine and neuter dem, feminine der, plural den + -n.
f Kannst du [mich] helfen? | mir | 你能帮我吗？ | Can you help me? # helfen 要第三格：mir。 ~ helfen takes the dative: mir.
f Das Buch gehört [den] Lehrer. | dem | 这本书是老师的。 | The book belongs to the teacher. # gehören 要第三格；Lehrer 阳性 → dem。 ~ gehören takes the dative; Lehrer is masculine → dem.
p Morgen hat ___{mein} Schwester Geburtstag. Ich schenke ___{sie} eine Tasche. Die Farbe gefällt ___{sie} sicher. ___{mein} Bruder kaufe ich nichts, er hat erst im Mai Geburtstag. | meine / ihr / ihr / Meinem | 明天是我妹妹的生日。我送她一个包。她肯定喜欢这个颜色。我不给弟弟买东西，他五月才过生日。 | Tomorrow is my sister's birthday. I'm giving her a bag. She'll surely like the colour. I'm not buying my brother anything, his birthday isn't until May. # meine Schwester 是主语（第一格）；schenken 和 gefallen 要第三格：sie → ihr；给谁买 → 第三格：Meinem Bruder。 ~ meine Schwester is the subject (nominative); schenken and gefallen take the dative: sie → ihr; the person you buy for is dative: Meinem Bruder.
p Entschuldigung, können Sie ___{ich} helfen? Ich suche ___{der} Bahnhof. – Kommen Sie mit ___{ich}, ich zeige ___{Sie} den Weg. | mir / den / mir / Ihnen | 打扰一下，您能帮我吗？我在找火车站。——跟我来，我给您指路。 | Excuse me, can you help me? I'm looking for the station. – Come with me, I'll show you the way. # helfen + 第三格 mir；suchen + 第四格 den Bahnhof；mit 后面要第三格 mir；zeigen：给谁 → Ihnen。 ~ helfen + dative mir; suchen + accusative den Bahnhof; mit takes the dative mir; zeigen: to whom → Ihnen.
`);

  unit({
    id: 'a2-praep', level: 'A2', n: 2, icon: 'pin',
    title: 'Präpositionen: Ort und Zeit', zh: '介词：第四格、第三格、时间和地点',
    tip:
      '<h4>总是第四格</h4>' +
      '<p><b>durch, für, gegen, ohne, um</b>：<i>für meinen Vater, ohne den Hund</i></p>' +
      '<h4>总是第三格</h4>' +
      '<p><b>aus, bei, mit, nach, seit, von, zu</b>：<i>mit dem Bus, seit einem Jahr, zu der → zur Post</i></p>' +
      '<p>缩写：zu dem → <b>zum</b> · zu der → <b>zur</b> · bei dem → <b>beim</b> · von dem → <b>vom</b></p>' +
      '<h4>时间</h4>' +
      '<div class="tbl"><table><tr><th>um</th><td>钟点</td><td>um 9 Uhr</td></tr>' +
      '<tr><th>am</th><td>日子、星期、一天中的时段</td><td>am Montag, am Wochenende, am Abend</td></tr>' +
      '<tr><th>im</th><td>月份、季节</td><td>im Juli, im Sommer</td></tr>' +
      '<tr><th>seit</th><td>从过去到现在</td><td>seit zwei Jahren</td></tr></table></div>' +
      '<h4>去哪儿</h4>' +
      '<ul><li><b>nach</b>：城市、没有冠词的国家、回家：<i>nach Berlin, nach Italien, nach Hause</i></li>' +
      '<li><b>zu</b>：人、地点和机构：<i>zum Arzt, zu meiner Oma, zur Post</i></li>' +
      '<li><b>aus</b> 来自哪里，<b>bei</b> 在谁那里：<i>aus der Türkei, bei Siemens, bei meiner Tante</i></li></ul>' +
      '<p>in, an, auf 等双向介词在 B1.1“Wechselpräpositionen”里。</p>'
  }, `
c Das Geschenk ist für ___ Vater. | meinen | meinem | mein | meiner # für 后面要第四格；Vater 阳性 → meinen。 ~ für takes the accusative; Vater is masculine → meinen. ~ 这个礼物是给我爸爸的。 ~ The present is for my father. ! meinem 是第三格；für 要第四格。 | mein 是第一格。 | meiner 是阴性第三格。 ! meinem is dative; für takes the accusative. | mein is nominative. | meiner is feminine dative.
c Ich fahre mit ___ Bus. | dem | den | der | das # mit 后面要第三格；Bus 阳性 → dem。 ~ mit takes the dative; Bus is masculine → dem. ~ 我坐公交车去。 ~ I'm going by bus. ! den 是第四格；mit 要第三格。 | der 是阴性第三格；Bus 是阳性。 | das 是中性第一格或第四格。 ! den is accusative; mit takes the dative. | der is feminine dative; Bus is masculine. | das is neuter nominative or accusative.
c Wir gehen ohne ___ Hund spazieren. | den | dem | der | des # ohne 后面要第四格：den Hund。 ~ ohne takes the accusative: den Hund. ~ 我们不带狗去散步。 ~ We're going for a walk without the dog. ! dem 是第三格；ohne 要第四格。 | der 是第一格。 | des 是第二格。 ! dem is dative; ohne takes the accusative. | der is nominative. | des is genitive.
c Ich wohne seit ___ Jahr in Wien. | einem | ein | einen | eines # seit 后面要第三格；Jahr 中性 → einem。 ~ seit takes the dative; Jahr is neuter → einem. ~ 我在维也纳住了一年了。 ~ I've been living in Vienna for a year. ! ein 是第一格或第四格。 | einen 是阳性第四格。 | eines 是第二格。 ! ein is nominative or accusative. | einen is masculine accusative. | eines is genitive.
c Ich gehe heute ___ Arzt. | zum | zur | beim | nach # 去看医生：zu dem Arzt = zum Arzt。 ~ Going to the doctor: zu dem Arzt = zum Arzt. ~ 我今天去看医生。 ~ I'm going to the doctor today. ! zur = zu der，Arzt 是阳性。 | beim 表示“在医生那里”，不是“去”。 | nach 用于城市、国家和 nach Hause，不用于人。 ! zur = zu der, but Arzt is masculine. | beim means 'at the doctor's', not 'to'. | nach is for towns, countries and nach Hause, not for people.
c Der Kurs beginnt ___ 9 Uhr. | um | am | im | in # 钟点用 um。 ~ Clock times take um. ~ 课九点开始。 ~ The course starts at 9 o'clock. ! am 用于日子和星期。 | im 用于月份和季节。 | in 不用于钟点。 ! am is for days. | im is for months and seasons. | in is not used for clock times.
c Wir fahren ___ Juli nach Spanien. | im | am | um | in der # 月份用 im。 ~ Months take im. ~ 我们七月去西班牙。 ~ We're going to Spain in July. ! am 用于日子和星期。 | um 用于钟点。 | 月份是阳性，用 im（= in dem），不是 in der。 ! am is for days. | um is for clock times. | Months are masculine: im (= in dem), not in der.
c ___ Montag habe ich frei. | Am | Im | Um | In # 星期用 am（= an dem）。 ~ Days of the week take am (= an dem). ~ 星期一我休息。 ~ I'm off on Monday. ! im 用于月份和季节。 | um 用于钟点。 | in 不能直接用于星期几。 ! im is for months and seasons. | um is for clock times. | in is not used with days of the week.
c Sie kommt ___ der Türkei. | aus | von | nach | zu # 来自哪个国家用 aus。 ~ Coming from a country takes aus. ~ 她来自土耳其。 ~ She comes from Turkey. ! von 表示从某人或某个地点出发，说国籍、出身用 aus。 | nach 表示去。 | zu 表示去某人或某地。 ! von means from a person or a starting point; for origin use aus. | nach means 'to'. | zu means going to a person or place.
c Ich fliege morgen ___ Berlin. | nach | zu | in | bei # 去城市用 nach。 ~ Going to a town takes nach. ~ 我明天飞去柏林。 ~ I'm flying to Berlin tomorrow. ! zu 用于人和机构，不用于城市名。 | in Berlin 表示“在柏林”，不是“去柏林”。 | bei 表示“在某人那里”。 ! zu is for people and places like shops, not for town names. | in Berlin means 'in Berlin', not 'to Berlin'. | bei means 'at someone's place'.
c Er arbeitet ___ Siemens. | bei | mit | von | zu # 在某家公司工作：bei。 ~ Working for a company: bei. ~ 他在西门子工作。 ~ He works at Siemens. ! mit 是“和、用”。 | von 是“从、……的”。 | zu 表示去，不表示工作地点。 ! mit means 'with'. | von means 'from' or 'of'. | zu means 'to', not where you work.
i Ich gehe ___ Post. | zur | zu + die # zu 要第三格：zu der Post = zur Post。 ~ zu takes the dative: zu der Post = zur Post. ~ 我去邮局。 ~ I'm going to the post office.
i Wir treffen uns ___ Wochenende. | am | an + das # 周末用 am。 ~ The weekend takes am. ~ 我们周末见面。 ~ We're meeting at the weekend.
i Nach dem Kurs gehe ich ___ Hause. | nach | nach / zu # 回家：nach Hause；在家：zu Hause。 ~ Going home: nach Hause; at home: zu Hause. ~ 下课后我回家。 ~ After the course I go home.
i Der Brief ist ___ meiner Mutter. | von | von / aus # 东西是谁寄来、谁的：von。 ~ Who something is from: von. ~ 这封信是我妈妈寄来的。 ~ The letter is from my mother.
i Ich lerne ___ zwei Jahren Deutsch. | seit | seit / vor # 从过去一直到现在：seit。 ~ From the past until now: seit. ~ 我学德语两年了。 ~ I've been learning German for two years.
i Wir laufen durch ___ Park. | den | der Park # durch 后面要第四格：den Park。 ~ durch takes the accusative: den Park. ~ 我们穿过公园。 ~ We walk through the park.
i Ich bin heute ___ meiner Tante. | bei | bei / zu # 在某人家里：bei。 ~ At someone's home: bei. ~ 我今天在姑妈家。 ~ I'm at my aunt's today.
o 我坐火车去。 | Ich fahre mit dem Zug. # mit + 第三格：dem Zug。 ~ mit + dative: dem Zug. ~ I'm going by train.
o 我去超市。 | Ich gehe zum Supermarkt. | Ich gehe in den Supermarkt. # zu dem → zum。 ~ zu dem → zum. ~ I'm going to the supermarket.
o 这是给你的。 | Das ist für dich. # für + 第四格：dich。 ~ für + accusative: dich. ~ This is for you.
m Kurzform | zu dem=zum;zu der=zur;bei dem=beim;von dem=vom;an dem=am # 介词和 dem / der 常常缩写成一个词。 ~ A preposition and dem / der often merge into one word.
f Ich fahre mit [den] Fahrrad. | dem | 我骑自行车去。 | I'm going by bike. # mit 要第三格；Fahrrad 中性 → dem。 ~ mit takes the dative; Fahrrad is neuter → dem.
f Wir fliegen im Sommer [zu] Italien. | nach | 我们夏天飞去意大利。 | We're flying to Italy in the summer. # 去没有冠词的国家用 nach。 ~ Countries without an article take nach.
p ___{#Zeit} Samstag fahre ich mit ___{meine} Freundin ___{#Ort} Hamburg. Der Zug fährt ___{#Zeit} 8 Uhr ab. Wir bleiben ___{#Zeit} Sonntag. | Am / meiner / nach / um;gegen / bis | 星期六我和女朋友去汉堡。火车八点开。我们待到星期天。 | On Saturday I'm going to Hamburg with my girlfriend. The train leaves at 8 o'clock. We're staying until Sunday. # 星期用 am；mit + 第三格 meiner Freundin；去城市用 nach；钟点用 um（“八点左右”用 gegen 也对）；“到……为止”用 bis。 ~ Days take am; mit + dative meiner Freundin; towns take nach; clock times take um (gegen, "around 8", is also right); 'until' is bis.
p Seit ___{ein} Monat wohne ich in Köln. Jeden Morgen fahre ich mit ___{das} Fahrrad zur Arbeit. Ich arbeite ___{#Ort} einer Bank. Nach der Arbeit gehe ich oft ___{#Ort} Hause. | einem / dem / bei / nach | 我在科隆住了一个月了。每天早上我骑自行车去上班。我在一家银行工作。下班后我常常回家。 | I've been living in Cologne for a month. Every morning I cycle to work. I work at a bank. After work I often go home. # seit 和 mit 都要第三格：einem Monat, dem Fahrrad；在公司工作用 bei；回家：nach Hause。 ~ seit and mit both take the dative: einem Monat, dem Fahrrad; working at a company is bei; going home: nach Hause.
`);

  unit({
    id: 'a2-konnektoren', level: 'A2', n: 3, icon: 'link',
    title: 'und, aber, denn, deshalb, trotzdem', zh: '连接两个主句：语序会不会变',
    tip:
      '<h4>不占位置：und, aber, oder, denn, sondern</h4>' +
      '<p>这五个词在两个句子中间，不算第一位，后面照常是主语 + 动词：</p>' +
      ex('Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.', '我待在家里，因为我病了') +
      '<p><b>sondern</b> 只用在否定（nicht / kein）后面：<i>Das ist kein Tee, sondern Kaffee.</i></p>' +
      '<h4>占第一位：deshalb, trotzdem, dann</h4>' +
      '<p>这些词本身就是第一位，所以动词紧跟在后面，主语放到动词后：</p>' +
      ex('Ich bin krank, <b>deshalb bleibe</b> ich zu Hause.', '我病了，所以待在家里') +
      ex('Ich bin krank, <b>trotzdem gehe</b> ich zur Arbeit.', '我病了，但还是去上班') +
      '<div class="tbl"><table><tr><th>意思</th><th>不占位置</th><th>占第一位</th><th>从句（B1.1）</th></tr>' +
      '<tr><td>原因</td><td>denn</td><td>–</td><td>weil</td></tr>' +
      '<tr><td>结果</td><td>–</td><td>deshalb</td><td>–</td></tr>' +
      '<tr><td>让步</td><td>aber</td><td>trotzdem</td><td>obwohl</td></tr></table></div>'
  }, `
c Ich bin müde, ___ ich habe schlecht geschlafen. | denn | deshalb | trotzdem | weil # 后半句是原因，语序没变（ich habe）→ denn。 ~ The second half is the reason and keeps normal order (ich habe) → denn. ~ 我很累，因为我没睡好。 ~ I'm tired because I slept badly. ! deshalb 表示结果，而且后面动词要紧跟：deshalb habe ich。 | trotzdem 表示“尽管如此”，意思不对。 | weil 引导从句，动词要放句末：weil ich schlecht geschlafen habe。 ! deshalb gives a result, and the verb would follow it directly: deshalb habe ich. | trotzdem means 'nevertheless', which doesn't fit. | weil starts a clause with the verb at the end: weil ich schlecht geschlafen habe.
c Es regnet, ___ bleiben wir zu Hause. | deshalb | denn | aber | und # 动词 bleiben 紧跟在连接词后面 → 要用占第一位的 deshalb。 ~ The verb bleiben follows the connector directly → it must be deshalb, which takes first position. ~ 下雨了，所以我们待在家里。 ~ It's raining, so we're staying at home. ! denn 引出原因，后面要正常语序：denn es regnet。 | aber 后面不倒装：aber wir bleiben。 | und 后面不倒装：und wir bleiben。 ! denn gives a reason and keeps normal order: denn es regnet. | aber keeps normal order: aber wir bleiben. | und keeps normal order: und wir bleiben.
c Ich bin krank, ___ gehe ich zur Arbeit. | trotzdem | deshalb | denn | aber # 生病了却去上班 → 让步，而且动词紧跟 → trotzdem。 ~ Ill but going to work is a concession, and the verb follows directly → trotzdem. ~ 我病了，但还是去上班。 ~ I'm ill, but I'm still going to work. ! deshalb 是“所以”，病了所以去上班不合逻辑。 | denn 表示原因，后面要正常语序。 | aber 后面不倒装：aber ich gehe。 ! deshalb means 'so', which is illogical here. | denn gives a reason and keeps normal order. | aber keeps normal order: aber ich gehe.
c Möchtest du Tee ___ Kaffee? | oder | aber | denn | deshalb # 两样选一样：oder。 ~ A choice between two things: oder. ~ 你想喝茶还是咖啡？ ~ Would you like tea or coffee? ! aber 表示转折。 | denn 表示原因，只连接句子。 | deshalb 表示结果，只连接句子。 ! aber means 'but'. | denn gives a reason and only links sentences. | deshalb gives a result and only links sentences.
c Das ist nicht mein Buch, ___ dein Buch. | sondern | aber | oder | denn # 前面有 nicht，“不是……而是……”→ sondern。 ~ After nicht, 'not … but …' is sondern. ~ 这不是我的书，而是你的书。 ~ That's not my book but yours. ! 前面是否定时，纠正用 sondern，不用 aber。 | oder 表示选择。 | denn 表示原因。 ! After a negative, the correction takes sondern, not aber. | oder offers a choice. | denn gives a reason.
c Ich habe Hunger, ___ ich esse jetzt. | und | deshalb | trotzdem | dann # 后面是正常语序（ich esse）→ 只能用不占位置的 und。 ~ Normal order follows (ich esse) → only und, which takes no position, fits. ~ 我饿了，现在要吃饭。 ~ I'm hungry and I'm eating now. ! deshalb 后面动词要紧跟：deshalb esse ich。 | trotzdem 后面也要倒装，而且意思不对。 | dann 后面也要倒装：dann esse ich。 ! After deshalb the verb follows directly: deshalb esse ich. | trotzdem also needs inversion, and the meaning is wrong. | After dann the verb also follows directly: dann esse ich.
c Ich habe keine Zeit, deshalb ___. | komme ich nicht | ich komme nicht | ich nicht komme | komme nicht ich # deshalb 占第一位，动词紧跟，主语在动词后。 ~ deshalb takes first position: the verb follows and the subject comes after it. ~ 我没时间，所以不来了。 ~ I don't have time, so I'm not coming. ! deshalb 占第一位，动词要紧跟在后面。 | 主句里变位动词不能放在句末。 | 主语 ich 要紧跟在动词后面。 ! deshalb takes first position, so the verb must follow it. | In a main clause the conjugated verb can't go to the end. | The subject ich must come right after the verb.
c Das Wetter ist schlecht, ___ wir gehen spazieren. | aber | trotzdem | deshalb | denn # 后面是正常语序（wir gehen）且意思是转折 → aber。 ~ Normal order follows (wir gehen) and the meaning is contrast → aber. ~ 天气不好，但我们还是去散步。 ~ The weather is bad, but we're going for a walk. ! trotzdem 后面要倒装：trotzdem gehen wir。 | deshalb 意思不对，而且要倒装。 | denn 表示原因，意思不对。 ! trotzdem needs inversion: trotzdem gehen wir. | deshalb has the wrong meaning and needs inversion. | denn gives a reason, which doesn't fit.
c Wir gehen erst einkaufen, ___ kochen wir. | dann | und | aber | denn # “先……然后……”，动词紧跟 → dann。 ~ 'First …, then …' with the verb right after → dann. ~ 我们先去买东西，然后做饭。 ~ We'll go shopping first, then we'll cook. ! und 后面不倒装：und wir kochen。 | aber 后面不倒装，而且意思不对。 | denn 后面不倒装，而且表示原因。 ! und keeps normal order: und wir kochen. | aber keeps normal order, and the meaning is wrong. | denn keeps normal order and gives a reason.
c Ich lerne Deutsch, ___ ich will in Deutschland studieren. | denn | weil | deshalb | dass # 原因 + 正常语序（ich will）→ denn。 ~ A reason with normal order (ich will) → denn. ~ 我学德语，因为我想在德国上大学。 ~ I'm learning German because I want to study in Germany. ! weil 后面动词要放句末：weil ich … studieren will。 | deshalb 表示结果，意思反了，而且要倒装。 | dass 不表示原因。 ! After weil the verb goes to the end: weil ich … studieren will. | deshalb gives a result, the wrong way round, and needs inversion. | dass does not give a reason.
i Ich trinke keinen Kaffee, ___ ich trinke Tee. | sondern | sondern / aber # 前面有 kein，纠正用 sondern。 ~ After kein, the correction takes sondern. ~ 我不喝咖啡，而是喝茶。 ~ I don't drink coffee, I drink tea.
i Der Bus ist weg, ___ gehe ich zu Fuß. | deshalb | deshalb / denn # 结果 + 动词紧跟 → deshalb。 ~ A result with the verb right after → deshalb. ~ 公交车开走了，所以我走路去。 ~ The bus has gone, so I'm walking.
i Ich habe wenig Geld, ___ kaufe ich das Handy. | trotzdem | trotzdem / deshalb # 钱少却买 → 让步：trotzdem。 ~ Little money but buying anyway → concession: trotzdem. ~ 我钱不多，但还是买了这部手机。 ~ I don't have much money, but I'm buying the phone anyway.
i Wir können ins Kino gehen ___ zu Hause bleiben. | oder | oder / aber # 两个选择 → oder。 ~ Two options → oder. ~ 我们可以去看电影，或者待在家里。 ~ We can go to the cinema or stay at home.
i Sie ist nett, ___ sie spricht zu viel. | aber | aber / denn # 转折 + 正常语序 → aber。 ~ Contrast with normal order → aber. ~ 她人很好，但话太多。 ~ She's nice, but she talks too much.
i Er bleibt zu Hause, ___ er ist krank. | denn | denn / deshalb # 原因 + 正常语序 → denn。 ~ A reason with normal order → denn. ~ 他待在家里，因为他病了。 ~ He's staying at home because he's ill.
i Zuerst frühstücke ich, ___ dusche ich. | dann | dann / und # “然后”+ 动词紧跟 → dann。 ~ 'then' with the verb right after → dann. ~ 我先吃早饭，然后洗澡。 ~ First I have breakfast, then I shower.
o 我病了，但我还是来。 | Ich bin krank, trotzdem komme ich. | Ich bin krank, aber ich komme trotzdem. # trotzdem 占第一位，动词 komme 紧跟。 ~ trotzdem takes first position, so komme follows directly. ~ I'm ill, but I'm coming anyway.
o 下雨了，所以我待在家。 | Es regnet, deshalb bleibe ich zu Hause. # deshalb 占第一位，动词 bleibe 紧跟。 ~ deshalb takes first position, so bleibe follows directly. ~ It's raining, so I'm staying at home.
o 我累了，但是很开心。 | Ich bin müde, aber glücklich. | Ich bin müde, aber ich bin glücklich. # aber 不占位置，连接两个形容词也可以。 ~ aber takes no position and can also link two adjectives. ~ I'm tired but happy.
m Satz ↔ Fortsetzung | Es regnet,=deshalb nehme ich einen Schirm.;Ich bin müde,=denn ich habe wenig geschlafen.;Ich habe Zeit,=aber keine Lust.;Ich trinke keinen Wein,=sondern Wasser.;Er ist krank,=trotzdem arbeitet er. # deshalb 引出结果，denn 引出原因，aber 转折，sondern 跟在否定后，trotzdem 表示让步。 ~ deshalb gives a result, denn a reason, aber a contrast, sondern follows a negative, and trotzdem a concession.
f Ich komme nicht, [deshalb] ich muss arbeiten. | denn | 我不来了，因为我要工作。 | I'm not coming because I have to work. # 后半句是原因而且语序没变（ich muss）→ denn。 ~ The second half is the reason with normal order (ich muss) → denn.
f Das ist kein Tee, [aber] Kaffee. | sondern | 这不是茶，而是咖啡。 | That's not tea, it's coffee. # 前面有 kein，纠正用 sondern。 ~ After kein, the correction takes sondern.
p Heute ist Sonntag, ___{#Folge} schlafe ich lange. Ich möchte schwimmen gehen, ___{#Gegensatz} das Schwimmbad ist geschlossen. Ich gehe also nicht schwimmen, ___{#Gegensatz} spazieren. Es ist kalt, ___{#Einräumung} gehe ich raus. | deshalb / aber / sondern / trotzdem | 今天是星期天，所以我睡懒觉。我想去游泳，但游泳馆关门了。所以我不去游泳，而是去散步。天很冷，但我还是出门。 | Today is Sunday, so I'm sleeping in. I'd like to go swimming, but the pool is closed. So I'm not going swimming but for a walk. It's cold, but I'm going out anyway. # schlafe ich（倒装）→ deshalb；das Schwimmbad ist（正常语序）转折 → aber；nicht 后面纠正 → sondern；gehe ich（倒装）让步 → trotzdem。 ~ schlafe ich (inverted) → deshalb; das Schwimmbad ist (normal order), contrast → aber; correction after nicht → sondern; gehe ich (inverted), concession → trotzdem.
p Ich lerne Deutsch, ___{#Grund} ich möchte in Berlin arbeiten. Jeden Tag lerne ich neue Wörter, ___{#Zeit} mache ich Übungen. Die Grammatik ist schwer, ___{#Gegensatz} sie macht Spaß. | denn / dann;danach / aber | 我学德语，因为我想在柏林工作。每天我学新单词，然后做练习。语法很难，但很有意思。 | I'm learning German because I'd like to work in Berlin. Every day I learn new words, then I do exercises. The grammar is hard, but it's fun. # 原因 + 正常语序 → denn；“然后”+ 倒装 → dann；转折 + 正常语序 → aber。 ~ A reason with normal order → denn; 'then' with inversion → dann; contrast with normal order → aber.
`);

  unit({
    id: 'a2-pronomen', level: 'A2', n: 4, icon: 'quote',
    title: 'man, jemand, welcher', zh: 'man、jemand、nichts 和疑问词 welch- / was für ein',
    tip:
      '<h4>man：泛指“人们”</h4>' +
      '<p>动词和 er 一样用单数：<i>In Österreich <b>spricht</b> man Deutsch. Hier <b>darf</b> man nicht parken.</i></p>' +
      '<h4>指人和指物</h4>' +
      '<div class="tbl"><table><tr><th></th><th>有</th><th>没有</th><th>全部</th></tr>' +
      '<tr><td>人</td><td>jemand</td><td>niemand</td><td>alle（复数）</td></tr>' +
      '<tr><td>事物</td><td>etwas</td><td>nichts</td><td>alles</td></tr></table></div>' +
      '<p>jemand, niemand, etwas, nichts, alles 后面动词用单数；<b>alle</b> 用复数：<i>Alle <b>sprechen</b> Deutsch.</i></p>' +
      '<h4>welch-：问“哪一个”</h4>' +
      '<p>词尾和 der / die / das 一样：<i>welch<b class="k">er</b> Bus, welch<b class="k">e</b> Jacke, welch<b class="k">es</b> Buch, welch<b class="k">en</b> Film（第四格）</i>。</p>' +
      '<h4>was für ein：问“什么样的”</h4>' +
      '<p>ein 的格由句子决定，不由 für 决定：<i>Was für <b>ein</b> Auto hast du? Was für <b>einen</b> Film siehst du?</i></p>'
  }, `
c In Österreich ___ man Deutsch. | spricht | sprechen | sprichst | sprecht # man 后面动词和 er 一样用单数：spricht。 ~ After man the verb is singular, like er: spricht. ~ 在奥地利人们说德语。 ~ In Austria people speak German. ! man 后面用单数，不用复数。 | sprichst 是 du 的形式。 | sprecht 是 ihr 的形式。 ! man takes the singular, not the plural. | sprichst is the du form. | sprecht is the ihr form.
c Ist ___ zu Hause? – Nein, niemand. | jemand | niemand | etwas | man # 问“有没有人”→ jemand。 ~ Asking whether anyone is there → jemand. ~ 有人在家吗？——没有，没人在。 ~ Is anyone at home? – No, nobody. ! niemand 是“没有人”，放在问句里意思反了。 | etwas 指事物，不指人。 | man 是泛指的“人们”，不能这样提问。 ! niemand means 'nobody', the opposite of the question. | etwas refers to things, not people. | man means people in general and can't be asked about like this.
c Ich habe Hunger, aber im Kühlschrank ist ___. | nichts | niemand | etwas | kein # 冰箱里什么都没有 → nichts。 ~ Nothing in the fridge → nichts. ~ 我饿了，但冰箱里什么都没有。 ~ I'm hungry, but there's nothing in the fridge. ! niemand 指人。 | etwas 是“有东西”，和 aber 的意思矛盾。 | kein 后面要接名词。 ! niemand refers to people. | etwas means 'something', which clashes with aber. | kein needs a noun after it.
c ___ Bus fährt zum Bahnhof? | Welcher | Welche | Welches | Welchen # Bus 阳性、是主语 → welcher。 ~ Bus is masculine and the subject → welcher. ~ 哪路公交车去火车站？ ~ Which bus goes to the station? ! welche 用于阴性和复数。 | welches 用于中性。 | welchen 是阳性第四格；这里 Bus 是主语。 ! welche is for feminine and plural nouns. | welches is for neuter nouns. | welchen is masculine accusative; here Bus is the subject.
c ___ Jacke gefällt dir? | Welche | Welcher | Welches | Welchen # Jacke 阴性 → welche。 ~ Jacke is feminine → welche. ~ 你喜欢哪件外套？ ~ Which jacket do you like? ! welcher 用于阳性。 | welches 用于中性。 | welchen 是阳性第四格。 ! welcher is for masculine nouns. | welches is for neuter nouns. | welchen is masculine accusative.
c Was für ___ Auto hast du? | ein | einen | eine | einem # Auto 中性，第四格 → ein；für 在这里不决定格。 ~ Auto is neuter, accusative → ein; here für does not decide the case. ~ 你有一辆什么样的车？ ~ What kind of car do you have? ! einen 是阳性第四格；Auto 是中性。 | eine 用于阴性。 | einem 是第三格；was für 里的 für 不要求格。 ! einen is masculine accusative; Auto is neuter. | eine is for feminine nouns. | einem is dative; the für in was für governs no case.
c Was für ___ Film möchtest du sehen? | einen | ein | einem | eine # Film 阳性，是 sehen 的宾语 → einen。 ~ Film is masculine and the object of sehen → einen. ~ 你想看什么样的电影？ ~ What kind of film would you like to see? ! ein 是阳性第一格；这里 Film 是宾语。 | einem 是第三格。 | eine 用于阴性。 ! ein is masculine nominative; here Film is the object. | einem is dative. | eine is for feminine nouns.
c Möchtest du ___ trinken? | etwas | jemand | nichts | man # 问要不要喝东西 → etwas。 ~ Offering something to drink → etwas. ~ 你想喝点什么吗？ ~ Would you like something to drink? ! jemand 指人。 | nichts 是“什么都不”，邀请时不合适。 | man 是泛指的人。 ! jemand refers to a person. | nichts means 'nothing', which doesn't suit an offer. | man means people in general.
c Im Kurs ___ alle Deutsch. | sprechen | spricht | sprichst | sprecht # alle 是复数 → sprechen。 ~ alle is plural → sprechen. ~ 课上大家都说德语。 ~ Everyone in the course speaks German. ! alle 是复数，动词不能用单数。 | sprichst 是 du 的形式。 | sprecht 是 ihr 的形式。 ! alle is plural, so the verb can't be singular. | sprichst is the du form. | sprecht is the ihr form.
c ___ Tag ist heute? – Montag. | Welcher | Welche | Welches | Was für # 问“哪一天”；Tag 阳性 → welcher。 ~ Asking 'which day'; Tag is masculine → welcher. ~ 今天星期几？——星期一。 ~ What day is it today? – Monday. ! welche 用于阴性和复数。 | welches 用于中性。 | was für 问“什么样的”，而且后面要 ein。 ! welche is for feminine and plural nouns. | welches is for neuter nouns. | was für asks 'what kind of' and needs ein.
i Hier ___ man nicht parken. | darf | dürfen # man → 单数：darf。 ~ man → singular: darf. ~ 这里不许停车。 ~ You're not allowed to park here.
i ___ Buch liest du gerade? | Welches | welch- # Buch 中性 → welches。 ~ Buch is neuter → welches. ~ 你现在在看哪本书？ ~ Which book are you reading at the moment?
i Was für ___ Wohnung sucht ihr? | eine | ein # Wohnung 阴性 → eine。 ~ Wohnung is feminine → eine. ~ 你们在找什么样的公寓？ ~ What kind of flat are you looking for?
i Hast du ___ gehört? | etwas | etwas / jemand # 听到“什么东西”→ etwas。 ~ Hearing 'something' → etwas. ~ 你听到什么了吗？ ~ Did you hear something?
i Wie ___ man das auf Deutsch? | sagt | sagen # man → 单数：sagt。 ~ man → singular: sagt. ~ 这个用德语怎么说？ ~ How do you say that in German?
i ___ hat angerufen, das Telefon war still. | Niemand | jemand / niemand # 电话没响 → 没有人打来：niemand。 ~ The phone was silent → nobody called: niemand. ~ 没人打电话来，电话一直没响。 ~ Nobody called, the phone was silent.
i Mit ___ Zug fährst du? | welchem | welch- # mit 要第三格；Zug 阳性 → welchem。 ~ mit takes the dative; Zug is masculine → welchem. ~ 你坐哪趟火车？ ~ Which train are you taking?
o 有人在吗？ | Ist da jemand? | Ist jemand da? # 问“有没有人”用 jemand。 ~ Asking whether anyone is there uses jemand. ~ Is anybody there?
o 我什么都不知道。 | Ich weiß nichts. # nichts = 什么都不。 ~ nichts = nothing. ~ I don't know anything.
o 你喜欢哪部电影？ | Welcher Film gefällt dir? # Film 阳性，是主语 → welcher。 ~ Film is masculine and the subject → welcher. ~ Which film do you like?
m Frage ↔ Antwort | Wer kommt mit?=Niemand.;Was kaufst du?=Nichts.;Welcher Tag ist heute?=Montag.;Was für ein Auto hast du?=Ein kleines.;Wie sagt man das?=Ich weiß es nicht. # wer 问人，was 问事物，welch- 问“哪一个”，was für ein 问“什么样的”。 ~ wer asks about people, was about things, welch- asks 'which one' and was für ein 'what kind of'.
f In Deutschland [trinken] man viel Kaffee. | trinkt | 在德国人们喝很多咖啡。 | In Germany people drink a lot of coffee. # man 后面用单数：trinkt。 ~ man takes the singular: trinkt.
f [Welche] Film siehst du heute? | Welchen | 你今天看哪部电影？ | Which film are you watching today? # Film 阳性，是宾语 → welchen。 ~ Film is masculine and the object → welchen.
p Entschuldigung, ___{welch-} Bus fährt zum Zentrum? – Die Linie 5. – Und wo kann ___{#Pronomen} hier Fahrkarten kaufen? – Am Automaten, aber der ist kaputt, und ___{#Pronomen} repariert ihn. – Schade! Kann mir ___{#Pronomen} helfen? | welcher / man / niemand / jemand | 打扰一下，哪路公交车去市中心？——5 路。——这里在哪儿能买车票？——在自动售票机，但它坏了，也没人修。——真可惜！有人能帮我吗？ | Excuse me, which bus goes to the centre? – Number 5. – And where can you buy tickets here? – At the machine, but it's broken, and nobody is repairing it. – What a pity! Can anybody help me? # Bus 阳性主语 → welcher；泛指“人们”→ man；没人修 → niemand；问有没有人 → jemand。 ~ Bus is masculine and the subject → welcher; people in general → man; nobody repairs it → niemand; asking whether anyone can → jemand.
p Ich suche ein Geschenk für meinen Vater. Was für ___{ein} Geschenk? Vielleicht ein Buch. Aber ___{welch-} Buch? Er liest viel und hat fast ___{#Pronomen}. Vielleicht kaufe ich lieber ___{#Pronomen} anderes. | ein / welches / alles / etwas | 我在给爸爸找礼物。什么样的礼物呢？也许一本书。可是哪本书呢？他读得很多，几乎什么都有了。也许我还是买点别的。 | I'm looking for a present for my father. What kind of present? Maybe a book. But which book? He reads a lot and has almost everything. Maybe I'd better buy something else. # Geschenk 中性 → was für ein；Buch 中性 → welches；“几乎全部”→ alles；“别的东西”→ etwas anderes。 ~ Geschenk is neuter → was für ein; Buch is neuter → welches; 'almost everything' → alles; 'something else' → etwas anderes.
`);
})();
