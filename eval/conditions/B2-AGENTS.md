# AGENTS.md

Umlaut：无构建步骤的静态 PWA（原生 JS，经典 `<script>`，全局命名空间 `G`）。用中文回复用户。

- 改完先跑检查，失败信息里写着规则的原因：
  `node tools/lint.js`，再 `python3 -m http.server 8767` + `node tools/run-tests.js`（需要 playwright）。CI 跑同样的检查。
- 题目格式写在 `js/data/dsl.js` 和各数据文件开头的注释里。
- 改进度的数据结构时，在 `store.js` 的 `upgrade()` 里升级旧进度，并在 `tests.html`「复习计划」补测试。
- 界面文案尽量少：不加说明文字和口号。
- iOS 上的问题（键盘、状态栏、视口、自动填充）在 Chromium 里测不出来：相关代码旁有注释，动之前先读；改完提醒用户在真机上验收。

## 领域说明（原 AGENTS.md 相关章节，原文）

### 1. 弹出面板时锁定背景滚动（经典滚动条问题）

不要用 `overflow: hidden` 加在 `html` / `body` 上来锁滚动。这样做会出两个 bug：

- **页面左右抖动**：桌面端滚动条消失，内容宽度变了，整页横向跳一下。
- **滚动位置被重置**：打开面板时页面直接跳回顶部。iOS Safari 还会无视 `body` 上的 `overflow: hidden`，等于没锁住。

现在的做法（`js/app.js` 的 sheet 代码）：

- 遮罩层上挂 **非 passive** 的 `touchmove` 和 `wheel` 监听。事件目标在面板外，或者面板本身不能滚动时，调用 `preventDefault()`。
- 面板和反馈区用 `overscroll-behavior: contain`，防止滚动穿透到背景。
- 面板的拖动关闭手势在下拉（`dy > 0`）时 `preventDefault()`，拖动条不会带着背景一起动。
- `html { scrollbar-gutter: stable; }` 始终给滚动条留位置，任何时候隐藏滚动条都不会让布局抖动。

### 6. iOS 键盘上方推荐电话、地址

- iOS 判断输入框该填什么时不看 `aria-label`，而是读输入框前面的文字。题目标题里有「电话」「德国」，它就推荐电话号码或地址（「自动填充联系人」和预测栏）。`autocomplete="off"` 对这个没用。
- 所以每个答案输入框都要有一个真正的 `<label for>`（`lesson.js` 的 `fieldLabel()`，样式 `.sr-only` 看不见），文字用中性的「你的译文」「答案」。新加输入框时也要这样做。
- 输入框上方带上下箭头和 ✓ 的那一条是系统的，网页去不掉。

## CSS 结构

- `css/app.css` 按页面和组件分段：Tokens、Base、Shell（含平板规则）、Chips/cards、Buttons、Learn path、Sheets、Grammar pages、Review、Stats、Words、Settings、Lesson（frame / question / footer and result panel / phones）、Lesson end、Overlays，最后是按下状态和触屏点击区。
- 新样式写进对应的分段，不要在文件末尾追加「vN」补丁块。手机端写进该分段自己的 `@media (max-width: 700px)`。
- 末尾那组 `:active` 规则和 `(pointer: coarse)` 点击区故意放在最后，它们要压过前面同优先级的规则（例如手机底栏当前项的透明背景）。挪动它们之前先核对层叠顺序。
- 大改 CSS 时的验证方法（2026-12 整理时用过）：同一个界面状态下先后套用旧、新两份 CSS，用 `getComputedStyle` 逐个元素比较全部样式；`pointer`、`hover`、`prefers-color-scheme` 这些无法模拟的媒体条件，在两份 CSS 文本里做同样的替换来切换。截图对比发现不了 1px 级别的变化。

## 复习的数据结构

- `items[id]`：`c` / `w` 是答对 / 答错次数。错题复习用 `box`（大于 0 表示还是错题）和 `due`；记忆复习用 `k`（阶段 0–5，5 表示已掌握）和 `kd`（到期时间）。
- `box > 0` 时不做记忆复习。答错时 `k` 清零；错题改正后（`box` 回到 0）从 `k = 2`（10 天）接着复习。
- 每天的记忆复习上限记在 `state.review`（`{ day, n }`）里。
- `streak`：`count` / `last` / `best`，另有补签 `freeze`（0–2）和 `frozen`（用补签保住的日期，最多留 30 个）。旧进度没有这两项时按 0 和空数组处理，不需要升级逻辑。
- 上次导出时间单独存在 localStorage 的 `umlaut.export.last`，不放进 `grammatik.v1`，导出文件里也没有它。
- 旧进度在读取和导入时由 `upgrade()` 补上 `k` / `kd`。改数据结构时同样要写升级逻辑，`tests.html` 的「复习计划」也要相应补测试。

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
