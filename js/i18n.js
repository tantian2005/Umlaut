/* Interface language: Chinese or English. German strings are the keys.
   Learning content (sentences, options, tiles) always stays German; explanations come in the interface
   language (English from js/data/en/*.js, loaded only when English is chosen). */
(function () {
  'use strict';
  var ZH = {
    // navigation & chrome
    'Lernen': '学习', 'Wiederholen': '复习', 'Statistik': '统计', 'Einstellungen': '设置',
    'Navigation': '导航', 'Fortschritt': '进度', 'Serie': '连续天数', 'Tagesziel': '每日目标',
    'Serie: {n}': '连续 {n} 天', 'XP gesamt: {n}': '总经验 {n}', 'Heute {a} von {b} XP': '今日 {a}/{b} XP',
    '{n} Fehler fällig': '{n} 道错题待复习',
    // learning path
    'Mittelstufe I': '中级 I', 'Mittelstufe II': '中级 II',
    'Start': '开始', 'Weiter': '继续', 'Starten': '开始', 'Üben': '练习', 'Grammatik': '语法',
    'Schließen': '关闭', 'Zurück': '返回',
    '{t}, {n} von {m}': '{t}，{n}/{m}',
    '{n} von {m} Lektionen': '已完成 {n}/{m} 课',
    '{lv}-Test': '{lv} 测试',
    'Abschnittstest': '阶段测试', '{n} Fragen': '{n} 题', '{n} von {m} Herzen': '{n}/{m} 颗心', 'Herzen': '红心', 'Bestwert: noch {n} Herz': '最好剩 {n} 颗心', 'Bestwert: noch {n} Herzen': '最好剩 {n} 颗心', 'Bis Frage {n} von {m}': '答到第 {n} 题，共 {m} 题', 'Zum Ergebnis': '看结果', 'Bestwert {n}%': '最高 {n}%',
    'Test starten': '开始测试', 'Wie gut ist dein Deutsch jetzt?': '你现在大概是什么水平？', 'Der Test beginnt hier und geht mit deinen Antworten hoch oder runter.': '从这里开始考，答对了往上，答错了往下。',
    // review
    'Fehler fällig': '道错题待复习', 'Zu wiederholen': '道题待复习', '{n} zu wiederholen': '{n} 道题待复习', 'Alles erledigt': '全部完成', '{n} später': '{n} 道稍后复习',
    'Gemischtes Training': '综合练习', '{n} Einheit': '{n} 个单元', '{n} Einheiten': '{n} 个单元',
    'Einheiten': '单元', 'Fehlerheft': '错题本', 'Offen': '未改对', 'Korrigiert': '已改对', '{a} offen · {b} korrigiert': '未改对 {a} · 已改对 {b}', 'Alle {n} anzeigen': '全部 {n} 个', 'Weniger anzeigen': '收起', 'Mehr anzeigen': '显示更多',
    'Rot: noch in der Wiederholung. Grün: inzwischen richtig beantwortet.': '红色：仍在复习中。绿色：之后已答对。',
    'Info: Rot heißt noch offen, Grün heißt gelernt': '说明：红色表示未掌握，绿色表示已掌握',
    // stats
    'Rekord': '最长连续', 'XP': '经验', 'Lektionen': '课时', 'Genauigkeit': '正确率', 'Lernzeit': '学习时长',
    'Einstufungstest': '起点测试', 'Willkommen bei Umlaut': '欢迎使用 Umlaut', 'Kurzer Test, der sich deinen Antworten anpasst: höchstens {n} Fragen. Kapitel, die du schon kannst, werden als erledigt markiert.': '先做个小测验，题目会按你的答题情况调整，最多 {n} 道。已经会的章节会标为完成，直接从适合你的地方开始。', 'Bei A1 anfangen': '不测了，从 A1 开始', 'Neu einstufen': '重新定级', 'Einstufungstest noch einmal machen. Fortschritt wird nicht gelöscht.': '再做一次起点测试。已有进度不会删除。', 'Höchstens {n} Fragen. Was du schon kannst, wird übersprungen.': '最多 {n} 道题，已经会的章节直接跳过。', 'Weiter mit {ch}': '从 {ch} 开始', 'Alles bestanden!': '全部通过！', 'Als erledigt markiert: {list}': '已标为完成：{list}',
    'Joker': '补签', 'Joker {a} / {b}': '补签 {a}/{b}', 'Rekord {n}': '最长 {n} 天', 'Joker voll': '补签已存满', 'Noch 1 Tag bis zum nächsten Joker': '再学 1 天得 1 次补签', 'Noch {n} Tage bis zum nächsten Joker': '再学 {n} 天得 1 次补签',
    '{n} Tage in Folge lernen: ein Joker, höchstens {m}.': '连续学 {n} 天得 1 次补签，最多存 {m} 次。', 'Einen Tag verpasst? Die nächste Lektion holt ihn automatisch nach, die Serie bleibt.': '哪天没学，下次学习时会自动补上，连续天数不断。', 'Nachgeholte Tage sind im Kalender blau.': '补上的日子在日历里是蓝色。', 'Verstanden': '知道了', '{n} h': '{n} 小时',
    'Häufige Fehler': '常犯的错', '{n} offen': '{n} 道未改对', 'Endungen und Kasus': '词尾和格', 'Wortstellung': '语序和动词位置', 'Verbformen': '动词形式', 'Präpositionen und Verbindungen': '介词和固定搭配', 'Konnektoren': '连接词', 'Wortwahl': '用词和表达', 'Diktat: Rechtschreibung': '听写拼写',
    'Wortkarten': '词卡', 'Wie heißt das auf Deutsch?': '用德语怎么说？', 'Plural': '复数', 'Artikel': '冠词', 'Artikel: {a}': '冠词不对：{a}', 'Plural: {a}': '复数：{a}', 'Mit sich: {a}': '要带 sich：{a}', '{n} fällig': '{n} 张到期', '{a} von {b} gelernt': '已学 {a} / {b}',
    'Grammatik nachschlagen': '语法速查', 'Neue Version beim nächsten Öffnen': '新版本已下载，下次打开生效', 'Wortliste': '词汇表',
    'TestDaF-Probe': 'TestDaF 模拟测验', '{n} Aufgaben · {m} Minuten': '{n} 题 · 限时 {m} 分钟', 'Letzte Ergebnisse': '最近成绩', 'Zuletzt {n}%': '上次 {n}%', 'Nach {ch} freigeschaltet': '学完 {ch} 后解锁', 'Strukturen': '语法结构', 'Noch unsicher: {list}': '还不稳：{list}', ', ': '、', 'Sicher in allen Teilen.': '各部分都比较稳。', 'Häufigster Fehler: {c}': '最常见的错：{c}', 'Diese Einheiten wiederholen': '建议复习这些单元', 'Zeit abgelaufen': '时间到', 'Restzeit': '剩余时间',
    'Schwachstellen': '薄弱点', 'Schwächste Einheiten': '最弱的单元', 'Auswahl': '选择题', 'Lückentext': '填空', 'Satzbau und Übersetzung': '组句和翻译', 'Zuordnen': '配对', 'Umformung': '句子改写',
    'Diese Woche': '本周', '15 Wochen': '近 15 周', '{n} min': '{n} 分钟',
    // settings
    'Töne': '音效', 'Vorlesen': '朗读', 'Nach jeder Antwort vorlesen': '答题后自动朗读', 'Vibration': '振动', 'Wiederholungs-Hinweis': '复习红点', 'Profi-Modus': '进阶模式', 'Mehr Übersetzen und Diktat': '更多翻译和听写', 'Automatische Sicherung': '自动备份', 'Datei wählen': '选择文件', 'Fortsetzen': '继续', 'Aus': '关闭', 'Gesichert': '已备份', 'Andere Optionen': '其他选项', 'Erklärung': '解析', 'Andere Wortstellung, auch richtig. Musterlösung: {a}': '语序不同，也正确。参考答案：{a}', 'Ein Wort zu viel.': '多了一个词。', 'Diktat': '听写', '{n} Sätze': '{n} 句', 'Schreib, was du hörst.': '写下你听到的句子', 'Normal': '正常', 'Langsam': '慢速', '{n} Fehler': '{n} 处拼写错误。', 'Es fehlt: {a}': '漏了：{a}。', 'Groß- und Kleinschreibung prüfen.': '注意大小写。', 'Groß- und Kleinschreibung: {a}': '注意大小写：{a}', 'Alle Wörter stimmen, aber die Wortstellung ist falsch.': '单词都对，但语序不对。', 'Es fehlt ein Wort: {a}': '少了一个词：{a}', 'Warum nicht die anderen?': '其他选项为什么错',
    'Design': '外观', 'Auto': '自动', 'Hell': '浅色', 'Dunkel': '深色', 'Sprache': '界面语言',
    'Daten': '数据', 'Exportieren': '导出', 'Importieren': '导入',
    'Fortschritt wird nur in diesem Browser gespeichert. Mit Export/Import oder QR-Code auf ein anderes Gerät übertragen.': '进度只保存在当前浏览器中。可通过导出 / 导入或扫码转移到其他设备。',
    'Info: Fortschritt wird nur in diesem Browser gespeichert': '说明：进度只保存在当前浏览器中',
    'Zurücksetzen löscht XP, Serie und den gesamten Lernfortschritt unwiderruflich.': '重置会永久删除经验、连续天数和全部学习进度，无法恢复。',
    'Fortschritt zurücksetzen': '重置进度',
    // QR sync (js/sync.js)
    'Fortschritt übertragen': '传进度', 'QR-Code zeigen': '显示二维码', 'QR-Code scannen': '扫码接收', 'Code eingeben': '输入代码', 'Fortschritt von einem anderen Gerät': '从另一台设备扫码接收进度', 'An anderes Gerät senden': '传到另一台设备', 'QR-Code': '二维码', 'Code': '代码', 'Auf dem anderen Gerät: QR-Code scannen oder Code eingeben': '在另一台设备上扫码，或输入代码', 'Auf dem anderen Gerät: QR-Code scannen': '在另一台设备上扫码', 'QR-Code wird vorbereitet …': '正在准备二维码…', 'QR-Code konnte nicht erstellt werden': '无法生成二维码', 'Fortschritt wird empfangen …': '正在接收进度…', 'Fortschritt übernommen': '已合并另一台设备的进度', 'Der Fortschritt im QR-Code ist unvollständig': '二维码里的进度不完整', 'Auf das andere Gerät übertragen': '已传到另一台设备', 'Nichts empfangen. Ist der QR-Code auf dem anderen Gerät noch offen?': '没有收到进度：另一台设备上的二维码还开着吗？', 'Nichts empfangen. Verbindung prüfen und noch einmal versuchen': '没有收到进度，请检查网络后再试', 'Dieser Browser kann die Kamera nicht nutzen': '这个浏览器不能用相机', 'Auf den QR-Code richten': '对准二维码', 'Das ist kein QR-Code von Umlaut': '这不是 Umlaut 的二维码', '{a} von {b} empfangen': '已收到 {a} / {b}', 'Kamera konnte nicht geöffnet werden': '无法打开相机', 'Der Scanner wurde nicht geladen. Online noch einmal versuchen': '扫码组件没有加载，请联网后再试', 'Keine Internetverbindung': '需要联网', 'Dieser Browser kann das nicht': '这个浏览器不支持',
    'Importieren?': '导入进度？', 'Fortschritt übernehmen?': '接收另一台设备的进度？', 'Er wird mit dem Fortschritt auf diesem Gerät zusammengeführt.': '会和这台设备上的进度合并。',
    'Ersetzen': '覆盖', 'Abbrechen': '取消', 'Importiert': '已导入', 'Zusammenführen': '合并', 'Zusammengeführt': '已合并', 'Zusammenführen behält den Fortschritt von beiden Geräten.': '合并会保留两台设备上的进度；覆盖会用文件替换当前进度。', 'Ungültige Datei': '文件无效',
    'Alles zurücksetzen?': '重置全部进度？', 'XP, Serie und Lernfortschritt werden unwiderruflich gelöscht.': '经验、连续天数和学习进度将被永久删除，无法恢复。',
    'Fortschritt nicht gespeichert. Bitte exportieren': '进度没有保存，请到设置里导出', 'Fortschritt nicht lesbar': '进度读不出来', 'Die alten Daten sind aufbewahrt. Eine Sicherung lässt sich importieren.': '原来的数据已留底。有备份的话可以导入。',
    'Löschen': '删除', 'Zurückgesetzt': '已重置',
    // lesson
    'Lektion beenden': '退出本课', 'Überspringen': '跳过', 'Jetzt nicht hören': '不便听', 'Diktat für 30 Minuten pausiert': '30 分钟内不再出听写题', 'Pausiert bis {t}': '已暂停，{t} 恢复', 'Wieder einschalten': '现在恢复', 'Keine deutsche Stimme auf diesem Gerät': '本机没有德语语音，不出听写题', 'Prüfen': '检查',
    'Richtig!': '正确！', 'Super!': '太棒了！', 'Genau!': '没错！', 'Sehr gut!': '很好！', 'Klasse!': '厉害！', 'Perfekt!': '完美！',
    'Richtige Lösung:': '正确答案：', 'Fast!': '差一点！', 'Schreibweise: {a}': '注意拼写：{a}',
    // gap hints in short texts (texts.js {#…})
    '#Grund': '原因', '#Einräumung': '让步', '#Gegensatz': '转折', '#Folge': '结果', '#Bedingung': '条件', '#Zeit': '时间', '#Ort': '地点', '#Mittel': '方式', '#Zweck': '目的', '#Quelle': '依据', '#Bezug': '关于', '#Ersatz': '代替', '#Ergänzung': '补充', '#Schluss': '总结', '#Paar': '成对连词', '#Vergleich': '比较', '#Konjunktion': '连词', '#Präposition': '介词', '#Relativpronomen': '关系代词', '#Pronomen': '代词', '#da-Wort': 'da + 介词', '#Modalpartikel': '语气词', '#Nomen': '名词', '#Verb': '动词',
    'Ergänze den Text.': '补全短文', 'Textlücken': '短文填空', 'Lücke {n}': '第 {n} 空', '{n} von {m} Lücken richtig': '{m} 个空答对 {n} 个',
    'Finde den Fehler und verbessere ihn.': '找出错误并改正', 'Verbesserung': '改正', 'Fehlersuche': '找错改错',
    'Wähle die richtige Antwort.': '选择正确答案', 'Ergänze die Lücke.': '填空', 'Bilde den Satz.': '组句', 'Finde die Paare.': '配对',
    'Antworten': '选项', 'Antwort': '答案', 'Sonderzeichen': '特殊字符', 'Dein Satz': '你的句子',
    '{lv} · Test': '{lv} · 测试',
    'Einheit gemeistert!': '单元已掌握！', 'Fehlerfrei!': '全部答对！', 'Lektion geschafft!': '本课完成！',
    '{lv} bestanden!': '{lv} 测试通过！', 'Noch nicht bestanden': '未通过',
    'Genau': '正确率', 'Zeit': '用时', '{n} Tag': '连续 {n} 天', '{n} Tage': '连续 {n} 天',
    'Tagesziel erreicht': '达成每日目标', 'Fehler': '错题',
    'Lektion beenden?': '退出本课？', 'Der Fortschritt dieser Lektion geht verloren.': '本课进度不会保存。',
    'Beenden': '退出', 'Weiterlernen': '继续学习',
    // custom exercise prompts
    'Infinitiv ↔ Präteritum': '不定式 ↔ 过去时', 'Konnektor ↔ 含义': '连词 ↔ 含义',
    'Nominativ: Was passt zusammen?': '第一格：哪些能搭配？', 'Wähle die höflichste Form.': '选择最礼貌的说法',
    'Indikativ ↔ Konjunktiv II': '直陈式 ↔ 第二虚拟式', 'Welcher Passivsatz (Präsens) passt?': '哪个被动句（现在时）正确？',
    'Zeitform ↔ Passiv': '时态 ↔ 被动形式', 'Verb ↔ Präposition': '动词 ↔ 介词',
    'Pronomen ↔ Reflexivpronomen (Akk)': '人称代词 ↔ 反身代词（第四格）', 'Präposition ↔ 含义': '介词 ↔ 含义',
    'Was bedeutet dasselbe?': '哪两句意思相同？', 'Was bedeutet das?': '这句话是什么意思？', '„Ich bin müde.“ → indirekte Rede': '„Ich bin müde.“ → 间接引语',
    'Indikativ ↔ Konjunktiv I (er/sie)': '直陈式 ↔ 第一虚拟式（er/sie）', 'Teil 1 ↔ Teil 2': '前半部分 ↔ 后半部分',
    'Welches Partizipialattribut passt?': '哪个分词定语正确？', 'Partizip ↔ Relativsatz': '分词 ↔ 关系从句',
    'Verb ↔ Nomen': '动词 ↔ 名词', 'Vermutung: ca. 50 %': '推测：约 50% 把握', 'Modalverb ↔ Bedeutung': '情态动词 ↔ 含义',
    'Welches Nomen gehört nicht dazu?': '哪个名词不属于这一类？', 'Nominativ ↔ Akkusativ': '第一格 ↔ 第四格',
    'Nomen-Verb-Verbindung ↔ Verb': '名词动词搭配 ↔ 动词', 'Bezugswort ↔ Relativwort': '先行词 ↔ 关系词',
    'TeKaMoLo': 'TeKaMoLo（时间–原因–方式–地点）', 'Positiv ↔ Komparativ': '原级 ↔ 比较级',
    'Satz ↔ Funktion': '句子 ↔ 功能', 'Satz ↔ Bedeutung': '句子 ↔ 含义',
    'Wohin? (Akk) ↔ Wo? (Dat)': '去哪里？（第四格）↔ 在哪里？（第三格）', 'Form ↔ Infinitiv': '形式 ↔ 不定式',
    'Adjektiv ↔ Präposition': '形容词 ↔ 介词', 'Partikel ↔ Funktion': '语气词 ↔ 功能', 'Bedeutung ↔ Form': '含义 ↔ 形式',
    'Satzanfang ↔ Ende': '句首 ↔ 句尾', 'Konnektor ↔ Zeitverhältnis': '连词 ↔ 时间关系', 'Präposition + Relativpronomen': '介词 + 关系代词',
    'Artikel ↔ Endung (Nominativ)': '冠词 ↔ 词尾（第一格）', 'Funktion ↔ Satz': '功能 ↔ 句子', 'Aktiv ↔ Passiv': '主动 ↔ 被动',
    'Nominativ ↔ Genitiv': '第一格 ↔ 第二格', 'Wo steht das Verb?': '动词在哪个位置？', 'Adjektiv ↔ Superlativ': '形容词 ↔ 最高级',
    'Satz ↔ Artikel': '句子 ↔ 冠词', 'Konnektor ↔ Präposition': '连词 ↔ 介词', 'Partizipialattribut ↔ Relativsatz': '分词定语 ↔ 关系从句',
    'Konnektor ↔ Funktion': '连词 ↔ 功能', 'Verb ↔ Bedeutung': '动词 ↔ 含义', 'Ersatzform ↔ Bedeutung': '替代形式 ↔ 含义',
    'Präposition ↔ Bedeutung': '介词 ↔ 含义', 'Redemittel ↔ Funktion': '表达 ↔ 功能', 'Funktion ↔ Ausdruck': '功能 ↔ 表达',
    'Schluss eines Aufsatzes': '议论文结尾', 'Gegenargument einleiten': '引出反方观点',
    // chapters & vocabulary
    'Erste Schritte': '第一步', 'Alltag': '日常生活', 'Grundlagen festigen': '巩固基础', 'Sätze erweitern': '扩展句子', 'Argumentieren & vermuten': '论证与推测',
    'Schriftsprache': '书面语', 'Wissenschaftssprache': '学术语言', 'TestDaF-Schreiben': 'TestDaF 写作',
    'Ziel: TestDaF TDN 4': '目标：TestDaF 4 分', 'Wortschatz': '词汇', 'Wörter': '词汇', 'Tests bestanden': '通过的测试',
    'Neue Wörter üben': '练习未学词汇', '{n} Übungen mit neuen Wörtern': '{n} 道题含未学词汇', 'Suchen': '搜索',
    'Kapitel wählen': '选择章节', 'Teilweise richtig': '部分正确', 'Schreibweise: {a}': '注意拼写：{a}', 'Teilweise richtig.': '部分正确。', 'Markierte Wörter prüfen.': '检查标出的词。',
    'Fast richtig: Artikel oder Endung prüfen.': '差一点：检查冠词或词尾。',
    'Alle Wörter stimmen, nur die Wortstellung nicht.': '单词都对，只是语序不同。德语语序有时比较灵活，如果你确定也通顺，可以点右上角的“我的答案也对”。', 'Indirekte Rede (Schriftsprache): Was passt?': '间接引语（书面语）：哪个正确？',
    'Indirekte Rede, Konjunktiv I': '间接引语（第一虚拟式）', 'Übersetze ins Deutsche.': '翻译成德语', 'Ich hatte recht': '我的答案也对',
    'Deine Übersetzung': '你的译文', 'Beta': '测试版',
    'Forme den Satz um.': '改写句子', 'Satz übernehmen': '填入原句', 'Mit {w}': '用 {w} 改写',
    'Passiv': '改成被动', 'Passiv mit Modalverb': '改成带情态动词的被动', 'Aktiv': '改成主动',
    'Nominalstil': '改成名词化表达', 'Verbalstil': '改成从句（动词化）',
    'Partizipialattribut': '改成分词定语', 'Relativsatz': '改成关系从句',
    'Indirekte Rede': '改成间接引语', 'Ohne wenn': '去掉 wenn 改写', 'Irrealer Wunsch': '改成非现实愿望',
    'Mit Modalverb': '用情态动词改写', 'Mit Pronominaladverb': '用代副词改写', 'Lernkalender': '学习日历', '{n} Lerntage im letzten Jahr': '过去一年学习 {n} 天',
    'Weniger': '少', 'Mehr': '多', 'Nur neue': '只看未学',
    'Alle': '全部', 'Neu': '未学', 'Gelernt': '已学', 'Keine Treffer': '无结果'
  };

  // English interface: same keys
  var EN = {
    'Lernen': 'Learn', 'Wiederholen': 'Review', 'Statistik': 'Stats', 'Einstellungen': 'Settings',
    'Navigation': 'Navigation', 'Fortschritt': 'Progress', 'Serie': 'Streak', 'Tagesziel': 'Daily goal',
    'Serie: {n}': '{n}-day streak', 'XP gesamt: {n}': '{n} XP in total', 'Heute {a} von {b} XP': 'Today {a}/{b} XP',
    '{n} Fehler fällig': '{n} mistakes to review',
    'Mittelstufe I': 'Intermediate I', 'Mittelstufe II': 'Intermediate II',
    'Wie gut ist dein Deutsch jetzt?': 'Where is your German now?', 'Der Test beginnt hier und geht mit deinen Antworten hoch oder runter.': 'The test starts here and moves up or down with your answers.', 'Start': 'Start', 'Weiter': 'Continue', 'Starten': 'Start', 'Üben': 'Practise', 'Grammatik': 'Grammar',
    'Schließen': 'Close', 'Zurück': 'Back',
    '{t}, {n} von {m}': '{t}, {n}/{m}',
    '{n} von {m} Lektionen': '{n}/{m} lessons done',
    '{lv}-Test': '{lv} test',
    'Abschnittstest': 'Chapter test', '{n} Fragen': '{n} questions', '{n} von {m} Herzen': '{n} of {m} hearts', 'Herzen': 'Hearts', 'Bestwert: noch {n} Herz': 'Best: {n} heart left', 'Bestwert: noch {n} Herzen': 'Best: {n} hearts left', 'Bis Frage {n} von {m}': 'Reached question {n} of {m}', 'Zum Ergebnis': 'See result', 'Bestwert {n}%': 'Best {n}%',
    'Test starten': 'Start test',
    'Fehler fällig': 'mistakes to review', 'Zu wiederholen': 'to review', '{n} zu wiederholen': '{n} to review', 'Alles erledigt': 'All done', '{n} später': '{n} later',
    'Gemischtes Training': 'Mixed practice', '{n} Einheit': '{n} unit', '{n} Einheiten': '{n} units',
    'Einheiten': 'Units', 'Fehlerheft': 'Mistakes', 'Offen': 'To fix', 'Korrigiert': 'Fixed', '{a} offen · {b} korrigiert': '{a} to fix · {b} fixed', 'Alle {n} anzeigen': 'Show all {n}', 'Weniger anzeigen': 'Show less', 'Mehr anzeigen': 'Show more',
    'Rot: noch in der Wiederholung. Grün: inzwischen richtig beantwortet.': 'Red: still under review. Green: answered correctly since.',
    'Info: Rot heißt noch offen, Grün heißt gelernt': 'Info: red means still open, green means learned',
    'Rekord': 'Best streak', 'XP': 'XP', 'Lektionen': 'Lessons', 'Genauigkeit': 'Accuracy', 'Lernzeit': 'Study time',
    'Einstufungstest': 'Placement test', 'Willkommen bei Umlaut': 'Welcome to Umlaut', 'Kurzer Test, der sich deinen Antworten anpasst: höchstens {n} Fragen. Kapitel, die du schon kannst, werden als erledigt markiert.': 'A short test that adapts to your answers, {n} questions at most. Chapters you already know are marked as done, so you start at the right place.', 'Bei A1 anfangen': 'Skip, start at A1', 'Neu einstufen': 'Redo placement', 'Einstufungstest noch einmal machen. Fortschritt wird nicht gelöscht.': 'Take the placement test again. Your progress is kept.', 'Höchstens {n} Fragen. Was du schon kannst, wird übersprungen.': 'Up to {n} questions. Chapters you already know are skipped.', 'Weiter mit {ch}': 'Start at {ch}', 'Alles bestanden!': 'All passed!', 'Als erledigt markiert: {list}': 'Marked as done: {list}',
    'Joker': 'Freeze', 'Joker {a} / {b}': 'Freezes {a}/{b}', 'Rekord {n}': 'best {n}', 'Joker voll': 'Freezes full', 'Noch 1 Tag bis zum nächsten Joker': '1 more day to the next freeze', 'Noch {n} Tage bis zum nächsten Joker': '{n} more days to the next freeze',
    '{n} Tage in Folge lernen: ein Joker, höchstens {m}.': 'Study {n} days in a row to earn a freeze, up to {m}.', 'Einen Tag verpasst? Die nächste Lektion holt ihn automatisch nach, die Serie bleibt.': 'Miss a day and your next lesson covers it. Your streak goes on.', 'Nachgeholte Tage sind im Kalender blau.': 'Covered days are blue in the calendar.', 'Verstanden': 'Got it', '{n} h': '{n} h',
    'Häufige Fehler': 'Common mistakes', '{n} offen': '{n} open', 'Endungen und Kasus': 'Endings and case', 'Wortstellung': 'Word order', 'Verbformen': 'Verb forms', 'Präpositionen und Verbindungen': 'Prepositions and collocations', 'Konnektoren': 'Connectors', 'Wortwahl': 'Word choice', 'Diktat: Rechtschreibung': 'Dictation spelling',
    'Wortkarten': 'Word cards', 'Wie heißt das auf Deutsch?': 'How do you say it in German?', 'Plural': 'Plural', 'Artikel': 'Article', 'Artikel: {a}': 'Wrong article: {a}', 'Plural: {a}': 'Plural: {a}', 'Mit sich: {a}': 'With sich: {a}', '{n} fällig': '{n} due', '{a} von {b} gelernt': '{a} of {b} learned',
    'Grammatik nachschlagen': 'Grammar lookup', 'Neue Version beim nächsten Öffnen': 'New version ready, used next time you open the app', 'Wortliste': 'Word list',
    'TestDaF-Probe': 'TestDaF mock test', '{n} Aufgaben · {m} Minuten': '{n} questions · {m} minutes', 'Letzte Ergebnisse': 'Recent results', 'Zuletzt {n}%': 'Last {n}%', 'Nach {ch} freigeschaltet': 'Unlocks after {ch}', 'Strukturen': 'Structures', 'Noch unsicher: {list}': 'Not yet solid: {list}', ', ': ', ', 'Sicher in allen Teilen.': 'Solid in every part.', 'Häufigster Fehler: {c}': 'Most common mistake: {c}', 'Diese Einheiten wiederholen': 'Review these units', 'Zeit abgelaufen': 'Time is up', 'Restzeit': 'Time left',
    'Schwachstellen': 'Weak spots', 'Schwächste Einheiten': 'Weakest units', 'Auswahl': 'Choice', 'Lückentext': 'Gap fill', 'Satzbau und Übersetzung': 'Build & translate', 'Zuordnen': 'Matching', 'Umformung': 'Rewriting',
    'Diese Woche': 'This week', '15 Wochen': '15 weeks', '{n} min': '{n} min',
    'Töne': 'Sounds', 'Vorlesen': 'Read aloud', 'Nach jeder Antwort vorlesen': 'Read aloud after each answer', 'Vibration': 'Vibration', 'Wiederholungs-Hinweis': 'Review badge', 'Profi-Modus': 'Advanced mode', 'Mehr Übersetzen und Diktat': 'More translation and dictation', 'Automatische Sicherung': 'Automatic backup', 'Datei wählen': 'Choose file', 'Fortsetzen': 'Resume', 'Aus': 'Off', 'Gesichert': 'Backed up', 'Andere Optionen': 'Other options', 'Erklärung': 'Explanation', 'Andere Wortstellung, auch richtig. Musterlösung: {a}': 'Different word order, also correct. Model answer: {a}', 'Ein Wort zu viel.': 'One word too many.', 'Diktat': 'Dictation', '{n} Sätze': '{n} sentences', 'Schreib, was du hörst.': 'Write what you hear.', 'Normal': 'Normal', 'Langsam': 'Slow', '{n} Fehler': '{n} spelling mistakes.', 'Es fehlt: {a}': 'Missing: {a}.', 'Groß- und Kleinschreibung prüfen.': 'Check capitalisation.', 'Groß- und Kleinschreibung: {a}': 'Capitals: {a}', 'Alle Wörter stimmen, aber die Wortstellung ist falsch.': 'All words are right, but the word order is wrong.', 'Es fehlt ein Wort: {a}': 'A word is missing: {a}', 'Warum nicht die anderen?': 'Why not the others?',
    'Design': 'Appearance', 'Auto': 'Auto', 'Hell': 'Light', 'Dunkel': 'Dark', 'Sprache': 'Language',
    'Daten': 'Data', 'Exportieren': 'Export', 'Importieren': 'Import',
    'Fortschritt wird nur in diesem Browser gespeichert. Mit Export/Import oder QR-Code auf ein anderes Gerät übertragen.': 'Progress is saved in this browser only. Use export / import or a QR code to move it to another device.',
    'Info: Fortschritt wird nur in diesem Browser gespeichert': 'Info: progress is saved in this browser only',
    'Zurücksetzen löscht XP, Serie und den gesamten Lernfortschritt unwiderruflich.': 'Resetting permanently deletes XP, streak and all learning progress.',
    'Fortschritt zurücksetzen': 'Reset progress',
    // QR sync (js/sync.js)
    'Fortschritt übertragen': 'Transfer progress', 'QR-Code zeigen': 'Show QR code', 'QR-Code scannen': 'Scan QR code', 'Code eingeben': 'Enter code', 'Fortschritt von einem anderen Gerät': 'Get progress from another device', 'An anderes Gerät senden': 'Send to another device', 'QR-Code': 'QR code', 'Code': 'Code', 'Auf dem anderen Gerät: QR-Code scannen oder Code eingeben': 'On the other device: scan the code or enter the number', 'Auf dem anderen Gerät: QR-Code scannen': 'Scan this on the other device', 'QR-Code wird vorbereitet …': 'Preparing the QR code…', 'QR-Code konnte nicht erstellt werden': 'Could not make the QR code', 'Fortschritt wird empfangen …': 'Receiving progress…', 'Fortschritt übernommen': 'Progress merged from the other device', 'Der Fortschritt im QR-Code ist unvollständig': 'The progress in the QR code is incomplete', 'Auf das andere Gerät übertragen': 'Sent to the other device', 'Nichts empfangen. Ist der QR-Code auf dem anderen Gerät noch offen?': 'Nothing received. Is the code still open on the other device?', 'Nichts empfangen. Verbindung prüfen und noch einmal versuchen': 'Nothing received. Check the connection and try again', 'Dieser Browser kann die Kamera nicht nutzen': 'This browser cannot use the camera', 'Auf den QR-Code richten': 'Point at the QR code', 'Das ist kein QR-Code von Umlaut': 'This is not an Umlaut QR code', '{a} von {b} empfangen': 'Received {a} of {b}', 'Kamera konnte nicht geöffnet werden': 'Could not open the camera', 'Der Scanner wurde nicht geladen. Online noch einmal versuchen': 'The scanner did not load. Try again online.', 'Keine Internetverbindung': 'You are offline', 'Dieser Browser kann das nicht': 'This browser cannot do this',
    'Importieren?': 'Import progress?', 'Fortschritt übernehmen?': 'Take progress from another device?', 'Er wird mit dem Fortschritt auf diesem Gerät zusammengeführt.': 'It is merged with the progress on this device.',
    'Ersetzen': 'Replace', 'Abbrechen': 'Cancel', 'Importiert': 'Imported', 'Zusammenführen': 'Merge', 'Zusammengeführt': 'Merged', 'Zusammenführen behält den Fortschritt von beiden Geräten.': 'Merge keeps the progress from both devices. Replace swaps it for the file.', 'Ungültige Datei': 'Invalid file',
    'Alles zurücksetzen?': 'Reset everything?', 'XP, Serie und Lernfortschritt werden unwiderruflich gelöscht.': 'XP, streak and learning progress will be deleted permanently.',
    'Fortschritt nicht gespeichert. Bitte exportieren': 'Progress not saved. Please export it in settings', 'Fortschritt nicht lesbar': 'Progress could not be read', 'Die alten Daten sind aufbewahrt. Eine Sicherung lässt sich importieren.': 'The old data is kept. If you have a backup, you can import it.',
    'Löschen': 'Delete', 'Zurückgesetzt': 'Reset done',
    'Lektion beenden': 'Quit lesson', 'Überspringen': 'Skip', 'Jetzt nicht hören': 'No audio', 'Diktat für 30 Minuten pausiert': 'No dictation for the next 30 minutes', 'Pausiert bis {t}': 'Paused until {t}', 'Wieder einschalten': 'Resume now', 'Keine deutsche Stimme auf diesem Gerät': 'No German voice on this device, so no dictation', 'Prüfen': 'Check',
    'Richtig!': 'Correct!', 'Super!': 'Great!', 'Genau!': 'Exactly!', 'Sehr gut!': 'Very good!', 'Klasse!': 'Brilliant!', 'Perfekt!': 'Perfect!',
    'Richtige Lösung:': 'Correct answer:', 'Fast!': 'Almost!', 'Schreibweise: {a}': 'Spelling: {a}',
    // gap hints in short texts (texts.js {#…})
    '#Grund': 'reason', '#Einräumung': 'concession', '#Gegensatz': 'contrast', '#Folge': 'result', '#Bedingung': 'condition', '#Zeit': 'time', '#Ort': 'place', '#Mittel': 'means', '#Zweck': 'purpose', '#Quelle': 'source', '#Bezug': 'regarding', '#Ersatz': 'instead', '#Ergänzung': 'addition', '#Schluss': 'conclusion', '#Paar': 'paired conjunction', '#Vergleich': 'comparison', '#Konjunktion': 'conjunction', '#Präposition': 'preposition', '#Relativpronomen': 'relative pronoun', '#Pronomen': 'pronoun', '#da-Wort': 'da + preposition', '#Modalpartikel': 'modal particle', '#Nomen': 'noun', '#Verb': 'verb',
    'Ergänze den Text.': 'Complete the text.', 'Textlücken': 'Text gaps', 'Lücke {n}': 'Gap {n}', '{n} von {m} Lücken richtig': '{n} of {m} gaps right',
    'Finde den Fehler und verbessere ihn.': 'Find the mistake and correct it.', 'Verbesserung': 'Correction', 'Fehlersuche': 'Find the error',
    'Wähle die richtige Antwort.': 'Choose the right answer.', 'Ergänze die Lücke.': 'Fill in the gap.', 'Bilde den Satz.': 'Build the sentence.', 'Finde die Paare.': 'Match the pairs.',
    'Antworten': 'Options', 'Antwort': 'Answer', 'Sonderzeichen': 'Special characters', 'Dein Satz': 'Your sentence',
    '{lv} · Test': '{lv} · Test',
    'Einheit gemeistert!': 'Unit mastered!', 'Fehlerfrei!': 'No mistakes!', 'Lektion geschafft!': 'Lesson complete!',
    '{lv} bestanden!': '{lv} passed!', 'Noch nicht bestanden': 'Not passed yet',
    'Genau': 'Accuracy', 'Zeit': 'Time', '{n} Tag': '{n}-day streak', '{n} Tage': '{n}-day streak',
    'Tagesziel erreicht': 'Daily goal reached', 'Fehler': 'Mistakes',
    'Lektion beenden?': 'Quit this lesson?', 'Der Fortschritt dieser Lektion geht verloren.': 'Progress in this lesson will be lost.',
    'Beenden': 'Quit', 'Weiterlernen': 'Keep learning',
    'Infinitiv ↔ Präteritum': 'Infinitive ↔ Präteritum',
    'Nominativ: Was passt zusammen?': 'Nominative: what goes together?', 'Wähle die höflichste Form.': 'Choose the most polite form.',
    'Indikativ ↔ Konjunktiv II': 'Indicative ↔ Konjunktiv II', 'Welcher Passivsatz (Präsens) passt?': 'Which passive sentence (present) is right?',
    'Zeitform ↔ Passiv': 'Tense ↔ passive', 'Verb ↔ Präposition': 'Verb ↔ preposition',
    'Pronomen ↔ Reflexivpronomen (Akk)': 'Pronoun ↔ reflexive pronoun (acc.)',
    'Was bedeutet dasselbe?': 'Which two mean the same?', 'Was bedeutet das?': 'What does this mean?', '„Ich bin müde.“ → indirekte Rede': '„Ich bin müde.“ → reported speech',
    'Indikativ ↔ Konjunktiv I (er/sie)': 'Indicative ↔ Konjunktiv I (er/sie)', 'Teil 1 ↔ Teil 2': 'Part 1 ↔ part 2',
    'Welches Partizipialattribut passt?': 'Which participle attribute is right?', 'Partizip ↔ Relativsatz': 'Participle ↔ relative clause',
    'Verb ↔ Nomen': 'Verb ↔ noun', 'Vermutung: ca. 50 %': 'Guess: about 50 % sure', 'Modalverb ↔ Bedeutung': 'Modal verb ↔ meaning',
    'Welches Nomen gehört nicht dazu?': 'Which noun does not belong?', 'Nominativ ↔ Akkusativ': 'Nominative ↔ accusative',
    'Nomen-Verb-Verbindung ↔ Verb': 'Noun-verb phrase ↔ verb', 'Bezugswort ↔ Relativwort': 'Antecedent ↔ relative word',
    'TeKaMoLo': 'TeKaMoLo (time – reason – manner – place)', 'Positiv ↔ Komparativ': 'Positive ↔ comparative',
    'Satz ↔ Funktion': 'Sentence ↔ function', 'Satz ↔ Bedeutung': 'Sentence ↔ meaning',
    'Wohin? (Akk) ↔ Wo? (Dat)': 'Where to? (acc.) ↔ Where? (dat.)', 'Form ↔ Infinitiv': 'Form ↔ infinitive',
    'Adjektiv ↔ Präposition': 'Adjective ↔ preposition', 'Partikel ↔ Funktion': 'Particle ↔ function', 'Bedeutung ↔ Form': 'Meaning ↔ form',
    'Satzanfang ↔ Ende': 'Beginning ↔ end', 'Konnektor ↔ Zeitverhältnis': 'Connector ↔ time relation', 'Präposition + Relativpronomen': 'Preposition + relative pronoun',
    'Artikel ↔ Endung (Nominativ)': 'Article ↔ ending (nominative)', 'Funktion ↔ Satz': 'Function ↔ sentence', 'Aktiv ↔ Passiv': 'Active ↔ passive',
    'Nominativ ↔ Genitiv': 'Nominative ↔ genitive', 'Wo steht das Verb?': 'Where does the verb go?', 'Adjektiv ↔ Superlativ': 'Adjective ↔ superlative',
    'Satz ↔ Artikel': 'Sentence ↔ article', 'Konnektor ↔ Präposition': 'Connector ↔ preposition', 'Partizipialattribut ↔ Relativsatz': 'Participle attribute ↔ relative clause',
    'Konnektor ↔ Funktion': 'Connector ↔ function', 'Verb ↔ Bedeutung': 'Verb ↔ meaning', 'Ersatzform ↔ Bedeutung': 'Alternative form ↔ meaning',
    'Präposition ↔ Bedeutung': 'Preposition ↔ meaning', 'Redemittel ↔ Funktion': 'Phrase ↔ function', 'Funktion ↔ Ausdruck': 'Function ↔ expression',
    'Schluss eines Aufsatzes': 'End of an essay', 'Gegenargument einleiten': 'Introducing a counter-argument',
    'Erste Schritte': 'First steps', 'Alltag': 'Everyday life', 'Grundlagen festigen': 'Strengthen the basics', 'Sätze erweitern': 'Longer sentences', 'Argumentieren & vermuten': 'Arguing & guessing',
    'Schriftsprache': 'Written language', 'Wissenschaftssprache': 'Academic language', 'TestDaF-Schreiben': 'TestDaF writing',
    'Ziel: TestDaF TDN 4': 'Goal: TestDaF TDN 4', 'Wortschatz': 'Vocabulary', 'Wörter': 'Words', 'Tests bestanden': 'Tests passed',
    'Neue Wörter üben': 'Practise new words', '{n} Übungen mit neuen Wörtern': '{n} exercises with new words', 'Suchen': 'Search',
    'Kapitel wählen': 'Choose a chapter', 'Teilweise richtig': 'Partly correct', 'Teilweise richtig.': 'Partly correct.', 'Markierte Wörter prüfen.': 'Check the marked words.',
    'Fast richtig: Artikel oder Endung prüfen.': 'Almost: check the article or ending.',
    'Alle Wörter stimmen, nur die Wortstellung nicht.': 'All words are right, only the word order differs. German word order is sometimes flexible: if you are sure yours works too, tap “I was right”.', 'Indirekte Rede (Schriftsprache): Was passt?': 'Reported speech (written): which is right?',
    'Indirekte Rede, Konjunktiv I': 'Reported speech (Konjunktiv I)', 'Übersetze ins Deutsche.': 'Translate into German.', 'Ich hatte recht': 'I was right',
    'Deine Übersetzung': 'Your translation', 'Beta': 'Beta',
    'Forme den Satz um.': 'Rewrite the sentence.', 'Satz übernehmen': 'Copy the sentence', 'Mit {w}': 'Rewrite with {w}',
    'Passiv': 'Make it passive', 'Passiv mit Modalverb': 'Passive with a modal verb', 'Aktiv': 'Make it active',
    'Nominalstil': 'Use a noun phrase', 'Verbalstil': 'Use a clause (verbal style)',
    'Partizipialattribut': 'Use a participle attribute', 'Relativsatz': 'Use a relative clause',
    'Indirekte Rede': 'Use reported speech', 'Ohne wenn': 'Rewrite without wenn', 'Irrealer Wunsch': 'Make it an unreal wish',
    'Mit Modalverb': 'Rewrite with a modal verb', 'Mit Pronominaladverb': 'Rewrite with a pronominal adverb', 'Lernkalender': 'Study calendar', '{n} Lerntage im letzten Jahr': '{n} study days in the past year',
    'Weniger': 'Less', 'Mehr': 'More', 'Nur neue': 'New only',
    'Alle': 'All', 'Neu': 'New', 'Gelernt': 'Learned', 'Keine Treffer': 'No results'
  };

  // short Chinese unit names shown under the German title
  var UNIT_ZH = {
    'a1-praesens': '现在时', 'a1-artikel': '冠词和名词', 'a1-akkusativ': '第四格', 'a1-modal': '情态和可分动词',
    'a2-dativ': '第三格', 'a2-praep': '介词', 'a2-konnektoren': '连接句子', 'a2-pronomen': 'man 和 welch-',
    'b1-praeteritum': '过去时', 'b1-nebensatz': '从句', 'b1-satzstellung': '语序', 'b1-temporal': '时间从句',
    'b1-relativ': '关系从句', 'b1-adjektiv': '形容词变格', 'b1-komparativ': '比较级与最高级', 'b1-konjunktiv2': '第二虚拟式',
    'b1-passiv': '被动态', 'b1-futur': '将来时与 werden', 'b1-zu': 'zu 不定式', 'b1-lassen': 'lassen 的用法',
    'b1-praepverben': '介词动词', 'b1-wechselpraep': '双向介词', 'b1-reflexiv': '反身动词', 'b1-genitiv': '第二格',
    'b2-passiv': '被动替代形式', 'b2-infinitiv': '完成式与被动不定式', 'b2-k2-vergangenheit': '过去虚拟式', 'b2-k1': '第一虚拟式',
    'b2-konnektoren': '双部连词', 'b2-partizip': '分词定语', 'b2-nominal': '名词化', 'b2-vermutung': '推测表达',
    'b2-ndeklination': '弱变化名词', 'b2-satzverbindungen': '句子连接', 'b2-praep-genitiv': '二格介词', 'b2-nvv': '名词动词搭配',
    'b2-adjpraep': '形容词介词搭配', 'b2-relativ': '扩展关系从句', 'b2-es': 'es 的用法', 'b2-partikeln': '语气词', 'b2-praefix': '前缀动词',
    'c1-nominalstil': '名词化与动词化', 'c1-partizip': '扩展分词定语', 'c1-konnektoren': '论证连接词', 'c1-redewiedergabe': '转述他人观点',
    'c1-modalitaet': '情态替代形式', 'c1-grafik': '图表描述', 'c1-praepositionen': '书面语介词', 'c1-verbenpraep': '学术动词搭配',
    'c1-hypothese': '假设与表态', 'c1-textverweise': '篇章衔接'
  };

  var WEEKDAYS = { en: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], zh: ['日', '一', '二', '三', '四', '五', '六'] };

  function lang() { return (G.store && G.store.state.settings.lang) === 'zh' ? 'zh' : 'en'; }

  var GENRE = { 'Zeitungsmeldung': '新闻短讯', 'E-Mail': '邮件', 'Forum': '论坛帖子', 'Ratgeber': '生活指南', 'Uni-Info': '大学通知',
    'Studie': '研究报告', 'Wohnungsanzeige': '租房广告', 'Stellenanzeige': '招聘广告', 'Grafikbeschreibung': '图表描述', 'Stellungnahme': '议论文', 'Langer Satz': '长句' };
  var GENRE_EN = { 'Zeitungsmeldung': 'News brief', 'E-Mail': 'E-mail', 'Forum': 'Forum post', 'Ratgeber': 'Advice column', 'Uni-Info': 'University notice',
    'Studie': 'Study', 'Wohnungsanzeige': 'Flat ad', 'Stellenanzeige': 'Job ad', 'Grafikbeschreibung': 'Describing a chart', 'Stellungnahme': 'Opinion essay', 'Langer Satz': 'Long sentence' };
  var PREFIX = {
    zh: { 'Auflösen: ': '改写为关系从句：', 'Nominalstil: ': '改为名词化表达：', 'Verbalstil: ': '改为动词句：' },
    en: { 'Auflösen: ': 'Rewrite as a relative clause: ', 'Nominalstil: ': 'Use a noun phrase: ', 'Verbalstil: ': 'Use a clause: ' }
  };
  function t(key, vars) {
    var zh = lang() === 'zh', D = zh ? ZH : EN, GN = zh ? GENRE : GENRE_EN;
    var s = D[key] || key;
    var g = s === key && /^(.+): (Was passt\?|Ergänze\.)$/.exec(key);
    if (g && GN[g[1]]) s = GN[g[1]] + (zh ? '：' + (g[2] === 'Ergänze.' ? '填空' : '哪个正确？') : ': ' + (g[2] === 'Ergänze.' ? 'fill in the gap' : 'which is right?'));
    if (s === key) {
      var P = PREFIX[lang()];
      for (var p in P) if (key.indexOf(p) === 0) { s = P[p] + key.slice(p.length); break; }
    }
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  }

  // translate static markup marked with data-i18n / data-i18n-label
  function applyStatic() {
    document.documentElement.lang = lang() === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-label]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-label'))); });
  }

  G.i18n = {
    lang: lang,
    t: t,
    // short unit name in the interface language, shown under the German title
    unitZh: function (id) { return lang() === 'zh' ? UNIT_ZH[id] || '' : (G.EN && G.EN.units[id] && G.EN.units[id].short) || ''; },
    // text genres ("Zeitungsmeldung" …) shown as a label; null for other words
    genre: function (k) { return GENRE[k] ? (lang() === 'zh' ? GENRE[k] : GENRE_EN[k]) : null; },
    _keys: { zh: ZH, en: EN },
    weekdays: function () { return WEEKDAYS[lang()]; },
    applyStatic: applyStatic
  };
  G.t = t;

  // English explanations: loaded only for the English interface, right after this script and before app.js.
  // (Switching the language reloads the page.)
  // Chinese explanations of wrong options and sentence translations (about 220 KB): not needed for the first
  // screen, so loaded when the first lesson starts (lesson.js). The English interface has its own (above).
  G.EXTRA_FILES = ['js/data/why.js', 'js/data/sent-zh.js'];
  var extras = null;
  G.loadExtras = function (query) {
    if (lang() === 'en') return Promise.resolve();
    return extras || (extras = Promise.all(G.EXTRA_FILES.map(function (f) {
      return new Promise(function (res) {
        var s = document.createElement('script');
        s.src = f + (query || '');
        s.onload = res;
        s.onerror = function () { extras = null; s.remove(); res(); };   // offline without cache: try again next lesson
        document.head.appendChild(s);
      });
    })));
  };
  G.EN_FILES = ['js/data/en/b1.js', 'js/data/en/b2.js', 'js/data/en/c1.js', 'js/data/en/words.js', 'js/data/en/a1a2.js'];
  if (lang() === 'en' && document.readyState === 'loading') {
    document.write(G.EN_FILES.map(function (f) { return '<script src="' + f + '"><\/script>'; }).join(''));
  }
})();
