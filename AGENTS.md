# AGENTS.md

Umlaut：无构建步骤的静态 PWA（原生 JS，经典 `<script>`，全局命名空间 `G`）。用中文回复用户。

- 改完先跑检查，失败信息里写着规则的原因：
  `node tools/lint.js`，再 `python3 -m http.server 8767` + `node tools/run-tests.js`（需要 playwright）。CI 跑同样的检查。
- 题目格式写在 `js/data/dsl.js` 和各数据文件开头的注释里。
- 改进度的数据结构时，在 `store.js` 的 `upgrade()` 里升级旧进度，并在 `tests.html`「复习计划」补测试。
- 界面文案尽量少：不加说明文字和口号。
- iOS 上的问题（键盘、状态栏、视口、自动填充）在 Chromium 里测不出来：相关代码旁有注释，动之前先读；改完提醒用户在真机上验收。
