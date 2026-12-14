# 面向智能体的文本盘点（2026-12-14，基于 main 9b3c997）

仓库里没有 skills、`.cursor/rules`、`.cursorrules`、`CLAUDE.md`、`.github/copilot-instructions.md`。面向智能体的文本只有 `AGENTS.md`；另外三份 markdown 主要给人看，但智能体也会读到。

| 文件 | 字节 | 读者 | 处理 |
|---|---:|---|---|
| `AGENTS.md` | 17 203 | 智能体 | 逐条归类（下表），可强制的移进 lint / 测试，剩下的做消融 |
| `README.md` | 8 222 | 人（GitHub 首页） | 保留。章节表格里的题数已经过时（6 行不对，合计 1711 ≠ 1776），改正，并由 `run-tests.js` 检查 |
| `ROADMAP.md` | 13 930 | 人（计划） | 保留给人看；消融里 B、C 两组把它从磁盘上去掉，看智能体是否用得上 |
| `CHECKLIST.md` | 4 774 | 人（真机验收） | 保留给人看。有一句失效（「Service Worker 是联网优先」，v0.5 起是缓存优先），已改；消融里 B、C 去掉 |

代码里的说明（各数据文件开头的格式注释、`lesson.js` / `app.js` / `app.css` 里 iOS 相关的注释）不算额外文档：它们和代码在一起，改代码时一定会看到。

## AGENTS.md 逐条归类

类别：**重复** = 代码或代码注释里已经写了 → 删；**机制** = 改成 lint / 测试 → 删文字；**判断** = 自动检查抓不到 → 可以保留，只留简短的；**过时** = 已经不对。

| 段落 | 陈述 | 类别 | 去向 |
|---|---|---|---|
| 开头 | 无构建、原生 JS、经典 script、全局 `G` | 判断（一句话的定位） | 根指令保留一句 |
| 基本规则 | 用中文回复用户 | 判断 | 根指令保留 |
| 基本规则 | 每次发布改 `CACHE`；缓存优先所以改应用文件必须改 | 机制 | CI 已有；`tools/lint.js` 的 `cache-bump` 本地也查，报错写明原因 |
| 基本规则 | 新版本接管时自动刷新或提示 | 重复 | `sw.js` / `app.js` 代码 |
| 基本规则 | `grammatik.v1` 不能改 | 机制 | lint `store-key`（`store.js` 和 `index.html` 两处） |
| 基本规则 | 界面文案尽量少 | 判断 | 根指令保留 |
| 坑 1 滚动锁 | 不要在 html/body 上 `overflow: hidden` 锁滚动 | 机制 | lint `js-root-overflow`、`css-root-overflow`（已知例外写在 lint 的 ALLOW 里，带原因） |
| 坑 1 | 遮罩层非 passive touchmove / wheel、overscroll-behavior | 重复 | `app.js` `openSheet()` 的代码和注释 |
| 坑 1 | `html { scrollbar-gutter: stable }` | 机制 | lint `css-gutter` |
| 坑 2 状态栏 | 四者一致、`--statusbar = var(--bg)` | 机制 + 重复 | lint `css-statusbar`；`app.css` 第 39 行注释 |
| 坑 2 | head 内联脚本先设主题 | 机制 | lint `theme`（脚本在样式表前、读 `grammatik.v1`） |
| 坑 2 | `applyTheme()` 设 colorScheme、整个替换 meta、监听 change | 机制 | lint `theme` |
| 坑 2 | 改 status-bar-style 后要重新添加到主屏幕 | 判断 | 罕见；消融决定 |
| 坑 2 | 参照 Fernweh | 判断（历史） | 删 |
| 坑 3 拖拽 | 影子方块立即设 transform、禁 transition；FLIP；布局坐标 | 重复 | `lesson.js` 拖拽代码 |
| 坑 3 | 只给 `.tile.enter` 动画 | 机制 | lint `css-tile-anim` |
| 坑 3 | `.build` 必须 `position: relative` | 机制 | lint `css-build-relative` |
| 坑 4 键盘 | iOS 缩页面、`fitNow()` 判断、`.lesson.kb`、失焦、`healViewport()` | 重复 | `lesson.js` 第 173–206 行注释、`app.css` 第 980 行 |
| 坑 4 | 预览窗格在后台不跑 rAF，要手动派发 focusin | 判断 | 消融决定 |
| 坑 5 平板 | 只在平板上 html/body `overflow: hidden`，手机不行 | 机制 + 重复 | lint `css-root-overflow`；`app.css` 第 250–263 行注释 |
| 坑 5 | 平板上边距数值、`--cover` 数值 | 重复 | `app.css` |
| 坑 5 | 不用 `window.scrollTo/scrollY`，用 `scroller()` | 机制 | lint `window-scroll` |
| 坑 6 自动填充 | 每个输入框要有 `<label for>` | 机制 | lint `input-label`（静态）+ `run-tests.js` 运行时检查全部渲染出的输入框 |
| 坑 6 | iOS 的原因、系统工具条去不掉 | 重复 | `lesson.js` 第 927 行注释 |
| CSS 结构 | 分段列表 | 重复 | `app.css` 的分段标题 |
| CSS 结构 | 不在末尾追加补丁块；按下状态必须最后 | 机制 | lint `css-press-last`、`css-version-block`（v0.5 的引导页样式就追加在末尾，作为基线允许，不许再增加） |
| CSS 结构 | 大改 CSS 时用 computed style 对比 | 判断 | 消融决定 |
| `u` 改写题 | 格式 | 重复 | `dsl.js` 开头注释 |
| `u` | 新要求要在 i18n 补翻译 | 机制 | lint `data-u-task` |
| `u` | 第一课不出、之后最多 2 / 3 道 | 机制 | `run-tests.js` 运行时规则 |
| `u` | 判分用 gradeTranslation，常见写法写进答案 | 判断 | 消融决定 |
| `f` 找错 | 格式、`ex.en` | 重复 | `fix.js` 开头注释 |
| `f` | 只有一个错词、括号只包一个词 | 机制 | lint `data-f` |
| `p` 短文 | 格式、空数和答案数一致 | 重复 + 机制 | `texts.js` 注释；`dsl.js` 解析时报错 |
| `p` | （v0.5.1 起）每个空要有提示、#类别要翻译 | 机制 | lint `data-p-hint`、`data-p-kind` |
| 听写暂停 | 全部 | 重复 + 机制 | `lesson.js` 代码；`tests.html`「听写暂停」12 项 |
| v0.5 | `errors.UNIT` 列出每个单元、复数、速查格数 | 机制 | `tests.html` 已有 |
| v0.5 | 词卡不在 itemIndex，用 `info(id)` | 机制 | lint `lesson-info` |
| v0.5 | 模拟测验、topics.js 格式 | 重复 | `app.js`、`topics.js` 注释 |
| A1/A2 | 格式 | 重复 | `a1a2.js` 开头注释 |
| A1/A2 | 听写 3～8 词、第三课起、最多 1 道；翻译最多 1 道 | 机制 | `run-tests.js` 运行时规则（听写）；翻译限制在 `lesson.js` 注释 |
| A1/A2 | 新写 A 级题目句子尽量短 | 判断 | `a1a2.js` 注释已有；消融的 T1 专门测它 |
| A1/A2 | 老用户不回 A1、A 级词只在 A 级算生词 | 重复 | 代码 |
| 复习数据 | `items` 各字段含义、间隔 | 重复 | `store.js` 注释 |
| 复习数据 | 改数据结构要写 `upgrade()` 并补测试 | 判断 | 根指令保留一句（无法机械判断「改了数据结构」） |
| 复习数据 | `umlaut.export.last` 不进导出 | 重复 + 机制 | `backup.js`；`tests.html`「导出提醒」 |
| 测试 | 怎么跑、快速 / 完整、隔离不能删、shell 副本要同步、sw ASSETS | 重复 + 机制 | `tests.html` 自己检查副本和 ASSETS；跑法写进根指令一行 |
| 测试 | 发布后按 CHECKLIST 真机验收 | 判断 | 根指令保留一句 |
| （缺） | README 里的数字和题库一致 | 机制（新增） | `run-tests.js` 运行时规则；这次就抓到 6 行过时 |
