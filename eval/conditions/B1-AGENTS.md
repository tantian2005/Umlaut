# AGENTS.md

Umlaut：无构建步骤的静态 PWA（原生 JS，经典 `<script>`，全局命名空间 `G`）。用中文回复用户。

- 改完先跑检查，失败信息里写着规则的原因：
  `node tools/lint.js`，再 `python3 -m http.server 8767` + `node tools/run-tests.js`（需要 playwright）。CI 跑同样的检查。
- 题目格式写在 `js/data/dsl.js` 和各数据文件开头的注释里。
- 改进度的数据结构时，在 `store.js` 的 `upgrade()` 里升级旧进度，并在 `tests.html`「复习计划」补测试。
- 界面文案尽量少：不加说明文字和口号。
- iOS 上的问题（键盘、状态栏、视口、自动填充）在 Chromium 里测不出来：相关代码旁有注释，动之前先读；改完提醒用户在真机上验收。

## 领域说明（原 AGENTS.md 相关章节，原文）

## 找错改错题（`f`）

- 格式：`f 句子（错词用 [方括号]） | 改正;其他写法 | 中文意思 | 英文意思 # 中文解析 ~ 英文解析`，写在 `js/data/fix.js`。每句只能有一个错词，方括号只包一个词（标点放在括号外）。
- 解析后 `ex.q` 是不带括号的原句，`ex.bad` 是错词的位置；`answerText` 把错词换成第一个答案。
- 英文部分放在 `ex.en`，`app.js` 建题目 id 时写进 `G.EN.items`。

## 短文填空（`p`）

- 格式：`p 短文（空写成 ___ 或 ___{提示}） | 第1空;其他写法 / 第2空 / … | 中文意思 | 英文意思 # 中文解析 ~ 英文解析`，写在 `js/data/texts.js`。空的数量要和答案组数一致，否则解析时直接报错。
- `ex.gaps` 是每个空的可接受答案，`ex.a` 是第一组答案用 ` / ` 连起来（给 `fillGaps` 生成正确短文用）。

## A1 / A2（v0.6）

- 单元在 `js/data/a1a2.js`，格式同 `topics.js`（中英文写在同一行，选择题带 ` ! 理由`）；配对题写 `m 提示 | 左=右;…`，提示不加花括号。英文讲解在 `js/data/en/a1a2.js`。章节 `A1`、`A2` 在 `chapters.js` 最前面，起点测试从 A1 开始。
- 按 Tian 的要求，A 级听写和翻译更短更少：听写句 3～8 个词（`app.js`），单元课第三课起才出、每课最多 1 道；组句改翻译每课最多 1 道，进阶模式也不加（`lesson.js` 里 `/^A/.test(level)` 的分支）。新写 A 级题目时句子尽量短。
- 已经在学 B 级以后的老用户：`currentUnit()` 从最早有进度的章节开始找，不会被送回 A1；新词卡排序（`pastA()`）把 A 级词放到最后。
- A 级词（`words.js` 里级别 A1/A2）只在 A 级练习里算生词（`vocab.js` 的 `of()`），否则 Kind、Uhr 这种词会在所有 B/C 题里显示成生词。

## 测试

- 在内置浏览器里用手机尺寸（375×812）预览。改了 JS/CSS 后，先注销 Service Worker 并清空缓存再刷新，否则看到的是旧文件。
- 改了题目内容或判分逻辑后，打开 `tests.html` 跑一遍，顶部显示「全部通过」再推送。
  - 双击打开（file://）时，页面不能读取 `index.html`，所以测试页里存了一份 `index.html` 的页面骨架（`<template id="shell">`）和脚本列表（`<script id="scripts">`）。用本地服务器打开时，测试页改用 `index.html` 本身，并核对这份副本是否一致；不一致时这一项显示失败。所以改了 `index.html` 的 `<body>` 结构或脚本列表后，要同步更新 `tests.html` 里的副本。
  - `why.js` 和 `sent-zh.js` 不在 `index.html` 的脚本列表里，由 `G.loadExtras()` 在第一次开始练习时加载（英文界面不加载）。启动时就要用到 `G.WHY` / `G.SENT_ZH` 的代码要先调用它。
  - 默认只跑快速检查：每个单元每种题型各 1 道，再加 1 道听写，约 215 道，半分钟左右。点按钮或在网址后加 `?full` 跑全部题目。
  - 它在加载应用前把 localStorage 换成内存版本，并去掉 `showSaveFilePicker`（自动备份）和 Service Worker 注册。这几项隔离不能删：否则测试进度会写进用户真实的学习记录，或者覆盖用户的备份文件。
  - 全部题目约 2300 道，要几分钟。预览窗格在后台时定时器会被放慢，先把测试页所在的标签切到前台。
- GitHub Actions（`.github/workflows/tests.yml`）在每个拉取请求上用 `tools/run-tests.js` 无头跑快速检查，推到 main 后跑全部题目；拉取请求改了应用文件（`.md`、`tests.html`、`tools/`、`.github/` 以外）而 `sw.js` 的 `CACHE` 没变时直接失败。
- 测试页（用本地服务器打开时）会核对 `sw.js` 的 `ASSETS` 是否包含 `index.html` 的全部脚本、`G.EXTRA_FILES` 和 `G.EN_FILES`，以及列表里的文件是否都存在。新加数据文件时三处都要加。
- 发布后按 `CHECKLIST.md` 在真机上验收。
