/* More A1 / A2 questions (v0.7.8): each unit had ~26, so new questions ran out by the 4th lesson.
   Line format: js/data/dsl.js (G.dsl.more, English next to the Chinese). They don't change G.need. */
(function () {
  'use strict';
  var M = G.dsl.more;

  M('a1-praesens', `
c Wir ___ heute leider keine Zeit. | haben | hat | habt | habe # 主语 wir → haben。 ~ Subject wir → haben. ~ 我们今天可惜没时间。 ~ Unfortunately we have no time today. ! hat 是 er/sie/es 的形式。 | habt 是 ihr 的形式。 | habe 是 ich 的形式。 ! hat is the er/sie/es form. | habt is the ihr form. | habe is the ich form.
c ___ ihr aus Österreich? | Seid | Sind | Seit | Ist # sein：ihr seid。 ~ sein: ihr seid. ~ 你们来自奥地利吗？ ~ Are you (all) from Austria? ! Sind 是 wir、sie 或 Sie 的形式。 | Seit 是介词“自从”，发音一样，拼写不同。 | Ist 是 er/sie/es 的形式。 ! Sind is the wir, sie or Sie form. | Seit is the preposition 'since': it sounds the same but is spelled differently. | Ist is the er/sie/es form.
c Meine Schwester ___ in einer Bäckerei. | arbeitet | arbeitt | arbeiten | arbeitest # 词干 arbeit- 以 -t 结尾，er/sie 前加 -e-：sie arbeitet。 ~ The stem arbeit- ends in -t, so er/sie adds -e- first: sie arbeitet. ~ 我姐姐在一家面包店工作。 ~ My sister works in a bakery. ! 词干以 -t 结尾时要加 -e-，没有 arbeitt。 | arbeiten 是 wir/sie/Sie 的形式。 | arbeitest 是 du 的形式。 ! After a stem ending in -t you need -e-: arbeitt doesn't exist. | arbeiten is the wir/sie/Sie form. | arbeitest is the du form.
c Was ___ du am Wochenende? | machst | macht | machen | mache # du → 词尾 -st。 ~ du → ending -st. ~ 你周末做什么？ ~ What are you doing at the weekend? ! macht 是 er/sie/es 或 ihr 的形式。 | machen 是 wir/sie/Sie 的形式。 | mache 是 ich 的形式。 ! macht is the er/sie/es or ihr form. | machen is the wir/sie/Sie form. | mache is the ich form.
c Der Zug ___ um acht Uhr. | fährt | fahrt | fahren | fährst # fahren：a 变 ä，只在 du 和 er/sie/es：er fährt。 ~ fahren: a becomes ä, only with du and er/sie/es: er fährt. ~ 火车八点开。 ~ The train leaves at eight. ! fahrt 是 ihr 的形式，没有变音。 | fahren 是复数或 Sie 的形式。 | fährst 是 du 的形式。 ! fahrt is the ihr form, with no umlaut. | fahren is the plural or Sie form. | fährst is the du form.
i ___ du Hunger? | Hast | haben # haben：du hast。 ~ haben: du hast. ~ 你饿吗？ ~ Are you hungry?
i Er ___ jeden Tag die Zeitung. | liest | lesen # lesen：e 变 ie；词干以 -s 结尾，只加 -t：er liest。 ~ lesen: e becomes ie; the stem ends in -s, so only -t is added: er liest. ~ 他每天看报纸。 ~ He reads the newspaper every day.
i Ihr ___ sehr gut Deutsch. | sprecht | sprechen # ihr 不换元音：ihr sprecht（只有 du 和 er 变成 i）。 ~ No vowel change with ihr: ihr sprecht (only du and er change to i). ~ 你们德语说得很好。 ~ You (all) speak German very well.
o 我们住在柏林。 | Wir wohnen in Berlin. | In Berlin wohnen wir. # 动词在第二位：Wir wohnen … ~ Verb in second position: Wir wohnen … ~ We live in Berlin.
f Du [arbeitst] zu viel. | arbeitest | 你工作太多了。 | You work too much. # 词干 arbeit- 以 -t 结尾，du 前要加 -e-：du arbeitest。 ~ The stem arbeit- ends in -t, so du needs -e- first: du arbeitest.
`);

  M('a1-artikel', `
c Das ist ___ Tisch. Der Tisch ist neu. | ein | eine | eines | einer # Tisch 是阳性（der Tisch），Das ist + 第一格：ein Tisch。 ~ Tisch is masculine (der Tisch); after Das ist comes the nominative: ein Tisch. ~ 这是一张桌子。桌子是新的。 ~ This is a table. The table is new. ! eine 用于阴性名词。 | eines 是第二格。 | einer 是阴性第三格或第二格。 ! eine is for feminine nouns. | eines is genitive. | einer is feminine dative or genitive.
c Ich habe ___ Auto. | kein | keine | keinen | nicht # 名词前否定用 kein；das Auto 是中性，第四格 kein。 ~ Before a noun, negate with kein; das Auto is neuter, accusative kein. ~ 我没有车。 ~ I don't have a car. ! keine 用于阴性或复数。 | keinen 用于阳性第四格。 | nicht 不能直接放在没有冠词的名词前。 ! keine is for feminine or plural nouns. | keinen is for masculine accusative. | nicht can't go right before a noun without an article.
c Die Lampe ist ___ teuer. | nicht | kein | keine | nichts # 否定形容词用 nicht。 ~ To negate an adjective, use nicht. ~ 这盏灯不贵。 ~ The lamp isn't expensive. ! kein 只否定名词。 | keine 也只否定名词。 | nichts 是“什么都没有”，不能否定形容词。 ! kein only negates nouns. | keine also only negates nouns. | nichts means 'nothing' and can't negate an adjective.
c Im Park spielen viele ___. | Kinder | Kinds | Kindes | Kind # das Kind 的复数是 die Kinder。 ~ The plural of das Kind is die Kinder. ~ 很多孩子在公园里玩。 ~ Lots of children are playing in the park. ! Kind 的复数不加 -s：没有 Kinds。 | Kindes 是第二格单数。 | viele 后面要用复数。 ! Kind doesn't take -s in the plural: Kinds doesn't exist. | Kindes is genitive singular. | viele needs a plural.
c ___ Frau dort ist meine Lehrerin. | Die | Der | Das | Den # Frau 是阴性：die Frau。 ~ Frau is feminine: die Frau. ~ 那边那位女士是我的老师。 ~ The woman over there is my teacher. ! der 是阳性。 | das 是中性。 | den 是阳性第四格。 ! der is masculine. | das is neuter. | den is masculine accusative.
i Das ist ___ Handy. Es ist neu. | ein | ein- # das Handy 中性：ein Handy。 ~ das Handy is neuter: ein Handy. ~ 这是一部手机。它是新的。 ~ This is a mobile phone. It's new.
i Ich trinke ___ Kaffee, nur Tee. | keinen | kein- # der Kaffee 阳性，第四格：keinen Kaffee。 ~ der Kaffee is masculine, accusative: keinen Kaffee. ~ 我不喝咖啡，只喝茶。 ~ I don't drink coffee, only tea.
i Auf dem Tisch liegen zwei ___. | Bücher | Buch, Plural # das Buch → die Bücher（加变音和 -er）。 ~ das Buch → die Bücher (umlaut plus -er). ~ 桌上放着两本书。 ~ There are two books on the table.
o 我没有时间。 | Ich habe keine Zeit. # die Zeit 阴性：keine Zeit。 ~ die Zeit is feminine: keine Zeit. ~ I have no time.
f Das ist [nicht] Problem. | kein | 这不是问题。 | That's no problem. # 否定一个没有冠词的名词要用 kein：Das ist kein Problem。 ~ To negate a noun without an article, use kein: Das ist kein Problem.
`);

  M('a1-akkusativ', `
c Ich sehe ___ Mann. | den | der | dem | des # sehen + 第四格；阳性 der → den。 ~ sehen + accusative; masculine der → den. ~ 我看见那个男人。 ~ I see the man. ! der 是第一格。 | dem 是第三格。 | des 是第二格。 ! der is nominative. | dem is dative. | des is genitive.
c Kennst du Tom? Ich kenne ___ gut. | ihn | er | ihm | sein # kennen + 第四格：er → ihn。 ~ kennen + accusative: er → ihn. ~ 你认识汤姆吗？我跟他很熟。 ~ Do you know Tom? I know him well. ! er 是第一格（主语）。 | ihm 是第三格。 | sein 是物主冠词“他的”。 ! er is nominative (subject). | ihm is dative. | sein is the possessive 'his'.
c Das ist ___ Bruder. | mein | meine | meinen | meinem # sein 后面用第一格：mein Bruder。 ~ After sein comes the nominative: mein Bruder. ~ 这是我的哥哥。 ~ This is my brother. ! meine 用于阴性或复数。 | meinen 是阳性第四格，但 sein 后面不用第四格。 | meinem 是第三格。 ! meine is for feminine or plural. | meinen is masculine accusative, but sein doesn't take the accusative. | meinem is dative.
c Ich suche ___ Schlüssel. | meinen | mein | meine | meinem # suchen + 第四格；der Schlüssel → meinen。 ~ suchen + accusative; der Schlüssel → meinen. ~ 我在找我的钥匙。 ~ I'm looking for my key. ! mein 是阳性第一格。 | meine 用于阴性或复数。 | meinem 是第三格。 ! mein is masculine nominative. | meine is for feminine or plural. | meinem is dative.
c Am Sonntag besuchen wir ___ Großeltern. | unsere | unser | unseren | unserem # 复数第四格：unsere。 ~ Plural accusative: unsere. ~ 星期天我们去看祖父母。 ~ On Sunday we visit our grandparents. ! unser 用于阳性或中性单数。 | unseren 是阳性第四格单数（或复数第三格）。 | unserem 是第三格单数。 ! unser is for masculine or neuter singular. | unseren is masculine accusative singular (or dative plural). | unserem is dative singular.
i Ich kaufe ___ Rock. | einen | ein- # der Rock 阳性，第四格：einen。 ~ der Rock is masculine, accusative: einen. ~ 我买一条裙子。 ~ I'm buying a skirt.
i Hörst du ___? Ich bin hier! | mich | ich # hören + 第四格：ich → mich。 ~ hören + accusative: ich → mich. ~ 你听得见我吗？我在这儿！ ~ Can you hear me? I'm here!
i Anna, wo ist ___ Jacke? | deine | dein- # die Jacke 阴性：deine。 ~ die Jacke is feminine: deine. ~ 安娜，你的夹克在哪儿？ ~ Anna, where's your jacket?
o 我在找我的手机。 | Ich suche mein Handy. # suchen + 第四格；das Handy → mein Handy。 ~ suchen + accusative; das Handy → mein Handy. ~ I'm looking for my phone.
f Ich habe [ein] Bruder und eine Schwester. | einen | 我有一个哥哥和一个姐姐。 | I have a brother and a sister. # haben + 第四格；der Bruder 阳性 → einen Bruder。 ~ haben + accusative; der Bruder is masculine → einen Bruder.
`);

  M('a1-modal', `
c Ich ___ heute leider nicht kommen. | kann | kannst | können | könnt # 情态动词 ich 和 er 形式一样，没有词尾：ich kann。 ~ Modal verbs have no ending with ich and er: ich kann. ~ 我今天可惜来不了。 ~ Unfortunately I can't come today. ! kannst 是 du 的形式。 | können 是 wir/sie/Sie 的形式。 | könnt 是 ihr 的形式。 ! kannst is the du form. | können is the wir/sie/Sie form. | könnt is the ihr form.
c Du ___ hier nicht rauchen. | darfst | darf | dürfen | darft # dürfen：du darfst。 ~ dürfen: du darfst. ~ 你不能在这儿抽烟。 ~ You're not allowed to smoke here. ! darf 是 ich 或 er 的形式。 | dürfen 是复数形式。 | 没有 darft 这个形式。 ! darf is the ich or er form. | dürfen is the plural form. | darft doesn't exist.
c Der Film ___ um acht Uhr an. | fängt | anfängt | fangt | fangen # 可分动词 anfangen：fängt 在第二位，an 在句末；a 变 ä。 ~ Separable anfangen: fängt in second place, an at the end; a becomes ä. ~ 电影八点开始。 ~ The film starts at eight. ! 主句里前缀要分开，不能用 anfängt。 | fangt 是 ihr 的形式，没有变音。 | fangen 是复数形式。 ! In a main clause the prefix splits off, so not anfängt. | fangt is the ihr form, without umlaut. | fangen is the plural form.
c Tim, ___ bitte das Fenster auf! | mach | machst | machen | machte # du 的命令式：去掉 -st，不要 du：Mach … auf! ~ du imperative: drop -st and du: Mach … auf! ~ 蒂姆，请把窗户打开！ ~ Tim, please open the window! ! machst 是陈述句的形式，命令式去掉 -st。 | machen 是 Sie 的命令式，要带 Sie。 | machte 是过去时。 ! machst is the statement form; the imperative drops -st. | machen is the Sie imperative and needs Sie. | machte is the past tense.
c Wir ___ morgen früh aufstehen. | müssen | muss | müsst | musst # wir → müssen。 ~ wir → müssen. ~ 我们明天得早起。 ~ We have to get up early tomorrow. ! muss 是 ich 或 er 的形式。 | müsst 是 ihr 的形式。 | musst 是 du 的形式。 ! muss is the ich or er form. | müsst is the ihr form. | musst is the du form.
i Er ___ eine Pizza essen. | möchte | möchten # möchten：er möchte（没有 -t）。 ~ möchten: er möchte (no -t). ~ 他想吃一个比萨。 ~ He'd like to eat a pizza.
i Ich rufe dich morgen ___. | an | anrufen # 可分动词 anrufen：前缀 an 放句末。 ~ Separable anrufen: the prefix an goes to the end. ~ 我明天给你打电话。 ~ I'll call you tomorrow.
i ___ Sie bitte langsam! | Sprechen | sprechen, Sie # Sie 的命令式：动词原形 + Sie。 ~ Sie imperative: infinitive + Sie. ~ 请您说慢一点！ ~ Please speak slowly!
o 我想买一件夹克。 | Ich möchte eine Jacke kaufen. # 情态动词在第二位，另一个动词的原形放句末。 ~ The modal verb is second; the other verb goes to the end as an infinitive. ~ I'd like to buy a jacket.
f Wir müssen jetzt [gehe]. | gehen | 我们现在得走了。 | We have to go now. # 情态动词后面的动词用原形：gehen。 ~ After a modal verb the other verb is an infinitive: gehen.
`);

  M('a2-dativ', `
c Ich helfe ___ Mutter. | meiner | meine | meinen | mein # helfen + 第三格；die Mutter → meiner。 ~ helfen + dative; die Mutter → meiner. ~ 我帮我妈妈。 ~ I help my mother. ! meine 是第一格或第四格。 | meinen 是阳性第四格或复数第三格。 | mein 是阳性/中性第一格。 ! meine is nominative or accusative. | meinen is masculine accusative or dative plural. | mein is masculine/neuter nominative.
c Das Buch gehört ___. | ihm | ihn | er | sein # gehören + 第三格：er → ihm。 ~ gehören + dative: er → ihm. ~ 这本书是他的。 ~ The book belongs to him. ! ihn 是第四格。 | er 是第一格。 | sein 是物主冠词“他的”，后面要有名词。 ! ihn is accusative. | er is nominative. | sein is the possessive 'his' and needs a noun.
c Ich zeige ___ Gast das Zimmer. | dem | den | der | des # 给谁看用第三格；der Gast → dem Gast。 ~ The person shown something is dative; der Gast → dem Gast. ~ 我带客人看房间。 ~ I show the guest the room. ! den 是第四格。 | der 是第一格。 | des 是第二格。 ! den is accusative. | der is nominative. | des is genitive.
c Wie geht es ___? – Danke, gut. | Ihnen | Sie | Ihr | Ihre # Wie geht es + 第三格：Sie → Ihnen。 ~ Wie geht es + dative: Sie → Ihnen. ~ 您好吗？——谢谢，很好。 ~ How are you? – Fine, thanks. ! Sie 是第一格或第四格。 | Ihr 是物主冠词“您的”。 | Ihre 也是物主冠词。 ! Sie is nominative or accusative. | Ihr is the possessive 'your'. | Ihre is also a possessive.
c Der Pullover gefällt ___ nicht. | mir | mich | ich | mein # gefallen + 第三格：ich → mir。 ~ gefallen + dative: ich → mir. ~ 我不喜欢这件毛衣。 ~ I don't like the jumper. ! mich 是第四格。 | ich 是第一格。 | mein 是物主冠词。 ! mich is accusative. | ich is nominative. | mein is a possessive.
i Kannst du ___ helfen? | mir | ich, Dativ # helfen + 第三格：mir。 ~ helfen + dative: mir. ~ 你能帮我吗？ ~ Can you help me?
i Ich schenke ___ Freundin Blumen. | meiner | mein-, Dativ # 送给谁用第三格；die Freundin → meiner。 ~ The person you give to is dative; die Freundin → meiner. ~ 我送女朋友花。 ~ I'm giving my girlfriend flowers.
i Der Kuchen schmeckt ___ sehr gut. | uns | wir, Dativ # schmecken + 第三格：wir → uns。 ~ schmecken + dative: wir → uns. ~ 我们觉得蛋糕很好吃。 ~ We think the cake tastes very good.
o 这件衬衫你穿很好看。 | Das Hemd steht dir gut. # stehen（合适、好看）+ 第三格：dir。 ~ stehen (to suit) + dative: dir. ~ The shirt suits you.
f Ich danke [dich] für die Hilfe. | dir | 谢谢你的帮助。 | Thank you for your help. # danken + 第三格：du → dir。 ~ danken + dative: du → dir.
`);

  M('a2-praep', `
c Ich fahre ___ dem Bus zur Arbeit. | mit | ohne | für | durch # mit + 第三格：mit dem Bus。 ~ mit + dative: mit dem Bus. ~ 我坐公交车去上班。 ~ I take the bus to work. ! ohne 要第四格（ohne den Bus），意思也不对。 | für 要第四格。 | durch 要第四格。 ! ohne takes the accusative (ohne den Bus), and the meaning is wrong too. | für takes the accusative. | durch takes the accusative.
c Das Geschenk ist ___ meinen Vater. | für | mit | zu | bei # für + 第四格：für meinen Vater。 ~ für + accusative: für meinen Vater. ~ 这个礼物是给我爸爸的。 ~ The present is for my father. ! mit 要第三格（mit meinem Vater）。 | zu 要第三格。 | bei 要第三格。 ! mit takes the dative (mit meinem Vater). | zu takes the dative. | bei takes the dative.
c Wir gehen ___ den Park. | durch | aus | von | mit # durch + 第四格：穿过公园。 ~ durch + accusative: through the park. ~ 我们穿过公园。 ~ We walk through the park. ! aus 要第三格。 | von 要第三格。 | mit 要第三格。 ! aus takes the dative. | von takes the dative. | mit takes the dative.
c Ich wohne seit drei Jahren ___ Hamburg. | in | nach | zu | an # 在城市里：in + 城市名。 ~ Being in a city: in + the city's name. ~ 我在汉堡住了三年了。 ~ I've lived in Hamburg for three years. ! nach 表示去城市（方向）。 | zu 用于去人或地方，不用于城市名。 | an 表示“在旁边”，比如 am Meer。 ! nach means going to a city (direction). | zu is for going to people or places, not city names. | an means 'at, by', as in am Meer.
c Der Kurs beginnt ___ Montag. | am | um | im | zum # 星期几用 am。 ~ Days of the week take am. ~ 课程星期一开始。 ~ The course starts on Monday. ! um 用于钟点。 | im 用于月份和季节。 | zum 表示方向或目的。 ! um is for clock times. | im is for months and seasons. | zum shows direction or purpose.
i Er fährt im Sommer ___ Österreich. | nach | wohin? # 去没有冠词的国家和城市：nach。 ~ Going to countries and cities without an article: nach. ~ 他夏天去奥地利。 ~ He's going to Austria in the summer.
i Ich gehe heute ___ Arzt. | zum | zu + dem # 去看医生：zu + dem = zum Arzt。 ~ Going to the doctor: zu + dem = zum Arzt. ~ 我今天去看医生。 ~ I'm going to the doctor today.
i Wir treffen uns ___ 18 Uhr. | um;gegen | Uhrzeit # 钟点用 um；gegen 表示“大约”。 ~ Clock times take um; gegen means 'around'. ~ 我们 18 点见。 ~ We're meeting at 6 pm.
o 我坐火车去慕尼黑。 | Ich fahre mit dem Zug nach München. | Mit dem Zug fahre ich nach München. # mit + 第三格（交通工具），nach + 城市。 ~ mit + dative (means of transport), nach + city. ~ I'm going to Munich by train.
f Wir fahren am Wochenende [zu] Berlin. | nach | 我们周末去柏林。 | We're going to Berlin at the weekend. # 去城市用 nach：nach Berlin。 ~ Going to a city takes nach: nach Berlin.
`);

  M('a2-konnektoren', `
c Es regnet, ___ gehen wir spazieren. | trotzdem | deshalb | denn | aber # 下雨（照样）去散步 → trotzdem，动词紧跟在后面。 ~ It's raining but we go anyway → trotzdem, with the verb right after it. ~ 下雨了，我们还是去散步。 ~ It's raining; we're going for a walk anyway. ! deshalb 表示结果，下雨不是去散步的原因。 | denn 后面是主语在前的语序：denn wir gehen。 | aber 后面也是主语在前：aber wir gehen。 ! deshalb shows a result; rain isn't the reason for the walk. | denn is followed by subject first: denn wir gehen. | aber is also followed by subject first: aber wir gehen.
c Wir bleiben zu Hause, ___ das Auto ist kaputt. | denn | deshalb | trotzdem | sondern # 原因 + 正常语序（主语在前）→ denn。 ~ A reason with normal order (subject first) → denn. ~ 我们待在家里，因为车坏了。 ~ We're staying at home because the car is broken. ! deshalb 表示结果，而且后面动词要紧跟。 | trotzdem 表示“尽管如此”。 | sondern 只用在否定之后。 ! deshalb shows a result, and the verb would have to follow it. | trotzdem means 'even so'. | sondern only follows a negation.
c Ich habe Hunger, ___ esse ich ein Brot. | deshalb | denn | aber | oder # 饿了 → 所以吃面包：deshalb，后面动词紧跟。 ~ Hungry → so I eat a roll: deshalb, verb right after it. ~ 我饿了，所以我吃一个面包。 ~ I'm hungry, so I'm eating a roll. ! denn 是原因，而且后面主语在前。 | aber 表示转折，而且后面主语在前。 | oder 表示选择。 ! denn gives a reason, and the subject would come first. | aber shows contrast, and the subject would come first. | oder offers a choice.
c Das ist nicht mein Handy, ___ das Handy von Tom. | sondern | aber | oder | denn # 前面否定，后面纠正 → sondern。 ~ A negation followed by the correction → sondern. ~ 这不是我的手机，而是汤姆的手机。 ~ That's not my phone, it's Tom's. ! aber 不用于“不是……而是……”。 | oder 表示选择。 | denn 表示原因。 ! aber isn't used for 'not … but rather …'. | oder offers a choice. | denn gives a reason.
c Fahren wir mit dem Bus, ___ gehen wir zu Fuß? | oder | aber | sondern | denn # 两个选项之间 → oder。 ~ Between two choices → oder. ~ 我们坐公交车还是走路？ ~ Shall we take the bus or walk? ! aber 表示转折。 | sondern 只用在否定之后。 | denn 表示原因。 ! aber shows contrast. | sondern only follows a negation. | denn gives a reason.
i Der Film war lang, ___ er war sehr gut. | aber;doch | Gegensatz # 转折，后面正常语序 → aber。 ~ Contrast with normal order after it → aber. ~ 电影很长，但是很好看。 ~ The film was long, but it was very good.
i Ich lerne viel, deshalb ___ ich gute Noten. | habe | haben # deshalb 占第一位，动词紧跟：deshalb habe ich。 ~ deshalb takes the first position, so the verb follows: deshalb habe ich. ~ 我学得很多，所以我成绩好。 ~ I study a lot, so I get good marks.
i Es ist kalt, trotzdem ___ er ein T-Shirt. | trägt | tragen # trotzdem 后动词紧跟；tragen：a 变 ä，er trägt。 ~ The verb follows trotzdem; tragen: a becomes ä, er trägt. ~ 天很冷，他还是穿着 T 恤。 ~ It's cold, but he's still wearing a T-shirt.
o 我很累，所以我待在家里。 | Ich bin müde, deshalb bleibe ich zu Hause. # deshalb 后面动词在前，主语在后。 ~ After deshalb the verb comes before the subject. ~ I'm tired, so I'm staying at home.
f Ich trinke keinen Kaffee, [aber] Tee. | sondern | 我不喝咖啡，而是喝茶。 | I don't drink coffee, but tea. # 前面否定，后面说正确的 → sondern。 ~ After a negation, the correct thing follows with sondern.
`);

  M('a2-pronomen', `
c In der Bibliothek ___ man leise sein. | muss | müssen | musst | müsst # man 用第三人称单数：man muss。 ~ man takes the third person singular: man muss. ~ 在图书馆里要安静。 ~ You have to be quiet in the library. ! müssen 是复数形式。 | musst 是 du 的形式。 | müsst 是 ihr 的形式。 ! müssen is the plural form. | musst is the du form. | müsst is the ihr form.
c Ist hier ___? – Nein, hier ist niemand. | jemand | niemand | man | etwas # 问“有人吗” → jemand。 ~ Asking whether anybody is there → jemand. ~ 这儿有人吗？——没有，这儿没人。 ~ Is anybody here? – No, there's nobody here. ! niemand 是回答里的“没有人”，问题里问的是“有没有人”。 | man 是泛指“人们”，不能这样单独用。 | etwas 指东西，不指人。 ! niemand is the 'nobody' of the answer; the question asks if anybody is there. | man means 'one, people' and can't stand alone like this. | etwas refers to things, not people.
c ___ Zug nimmst du, den um acht oder den um neun? | Welchen | Welcher | Welches | Welche # der Zug 是 nehmen 的宾语，第四格 → welchen。 ~ der Zug is the object of nehmen, accusative → welchen. ~ 你坐哪班火车，八点的还是九点的？ ~ Which train are you taking, the eight o'clock or the nine o'clock? ! welcher 是第一格。 | welches 用于中性。 | welche 用于阴性或复数。 ! welcher is nominative. | welches is for neuter. | welche is for feminine or plural.
c ___ ein Auto hast du? – Einen Kombi. | Was für | Welches | Wie | Was # 问“什么样的/哪种” → was für ein。 ~ Asking 'what kind of' → was für ein. ~ 你有一辆什么样的车？——一辆旅行车。 ~ What kind of car do you have? – An estate car. ! welches 后面不加 ein。 | Wie 后面不能直接加名词。 | Was 后面要有 für。 ! welches isn't followed by ein. | Wie can't be followed directly by a noun. | Was needs für after it.
c Ich habe heute ___ gegessen. Ich habe Hunger. | nichts | niemand | kein | jemand # “什么都没吃” → nichts。 ~ 'Haven't eaten anything' → nichts. ~ 我今天什么都没吃。我饿了。 ~ I haven't eaten anything today. I'm hungry. ! niemand 指人。 | kein 后面要有名词。 | jemand 指人，而且意思是“某人”。 ! niemand refers to people. | kein needs a noun after it. | jemand refers to a person, 'somebody'.
i ___ Jacke nimmst du, die rote oder die blaue? | Welche | welch- # die Jacke 阴性：welche。 ~ die Jacke is feminine: welche. ~ 你要哪件夹克，红的还是蓝的？ ~ Which jacket are you taking, the red one or the blue one?
i Hast du ___ für mich? – Ja, ein Geschenk! | etwas;was | etwas oder nichts? # 问“有东西吗” → etwas。 ~ Asking 'anything?' → etwas. ~ 你有东西给我吗？——有，一个礼物！ ~ Have you got something for me? – Yes, a present!
i Im Museum ___ man nicht fotografieren. | darf | dürfen # man → 第三人称单数：man darf。 ~ man → third person singular: man darf. ~ 博物馆里不许拍照。 ~ You're not allowed to take photos in the museum.
o 有人给你打过电话。 | Jemand hat dich angerufen. # jemand 作主语，动词用单数。 ~ jemand as subject takes a singular verb. ~ Somebody called you.
f In Österreich [sprechen] man Deutsch. | spricht | 在奥地利说德语。 | In Austria people speak German. # man 后面动词用第三人称单数：man spricht。 ~ After man the verb is third person singular: man spricht.
`);
})();
