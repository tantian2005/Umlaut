# AGENTS.md

给在这个仓库里工作的 AI 代理的说明。项目：Umlaut，无构建步骤的静态 PWA（原生 JS，经典 `<script>`，全局命名空间 `G`）。

## 基本规则

- 用中文回复用户。
- 每次发布都要改 `sw.js` 里的 `CACHE` 版本号，否则手机上会一直拿到旧文件。
- `sw.js` 缓存优先：启动完全不等网络，所有文件在安装新版本时一次下好。所以改了任何应用文件都必须改 `CACHE`（CI 会查），否则用户永远拿不到新文件。新版本接管时，如果刚打开且不在练习中，页面会自动刷新一次；否则提示下次打开生效。
- localStorage 的键 `grammatik.v1` 不能改，用户进度全在里面。
- 界面文案尽量少：不加说明文字和口号。

## 踩过的坑

### 1. 弹出面板时锁定背景滚动（经典滚动条问题）

不要用 `overflow: hidden` 加在 `html` / `body` 上来锁滚动。这样做会出两个 bug：

- **页面左右抖动**：桌面端滚动条消失，内容宽度变了，整页横向跳一下。
- **滚动位置被重置**：打开面板时页面直接跳回顶部。iOS Safari 还会无视 `body` 上的 `overflow: hidden`，等于没锁住。

现在的做法（`js/app.js` 的 sheet 代码）：

- 遮罩层上挂 **非 passive** 的 `touchmove` 和 `wheel` 监听。事件目标在面板外，或者面板本身不能滚动时，调用 `preventDefault()`。
- 面板和反馈区用 `overscroll-behavior: contain`，防止滚动穿透到背景。
- 面板的拖动关闭手势在下拉（`dy > 0`）时 `preventDefault()`，拖动条不会带着背景一起动。
- `html { scrollbar-gutter: stable; }` 始终给滚动条留位置，任何时候隐藏滚动条都不会让布局抖动。

### 2. 手机上切换深色模式，顶部状态栏颜色不变

- iOS 主屏幕 App 用的是 `apple-mobile-web-app-status-bar-style: black-translucent`：状态栏透明，页面内容画到最顶上。
- 参照 Fernweh 的做法：状态栏下面的颜色、页面背景（`html` 和 `body` 都设成 `var(--bg)`）、`theme-color` 和 `color-scheme` 四者必须始终一致。这样 iOS 会在浅色背景上用深色数字，在深色背景上用浅色数字。不要再在浅色模式下画一条深蓝色条：那样状态栏颜色和 `theme-color` 对不上，数字会看不清。
- 顶部的 `.statusbar-bg` 条高度是 `env(safe-area-inset-top)`，颜色 `--statusbar` 就等于 `var(--bg)`。
- `index.html` 的 `<head>` 里有一段内联脚本，在页面第一次绘制前就从 localStorage 读出主题，设置好 `data-theme`、`style.colorScheme` 和 `theme-color`，避免启动时闪一下错误的颜色。
- `applyTheme()` 切换主题时，要同时设置 `document.documentElement.style.colorScheme`，并换掉整个 `<meta name="theme-color">` 标签（创建新的再 `replaceWith`），不要只改 `content`：有些浏览器不会响应原地修改。
- 设置为「自动」时，必须监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件并重新执行 `applyTheme()`，否则系统切换深浅色后顶部不会跟着变。
- `apple-mobile-web-app-status-bar-style` 只在「添加到主屏幕」时读一次。改了它之后，用户必须删掉图标重新添加才会生效，要提醒用户。

### 3. 拖拽组句时方块闪动、乱飞

- 拖动时的影子方块是 `position: fixed; left: 0; top: 0`，靠 `transform` 定位。创建时必须立刻把 `transform` 设到方块的原位置，并禁止它的 `transition`，否则会从屏幕左上角“飞”过来。
- 入场动画只给新加入的方块（`.tile.enter`）。不要给 `.build .tile` 统一加动画：挪动占位块会重新插入 DOM，每次都会重放动画，看起来就是闪动。
- 用 `offsetLeft` / `offsetTop` 计算放置位置时，句子区 `.build` 必须是 `position: relative`，否则坐标是相对更外层元素算的，位置全错。
- 其他方块让位时用 FLIP 动画（先记旧位置，移动后反向位移再过渡回 0）；命中判断用布局坐标，不用 `getBoundingClientRect`，避免动画中途来回抖。

### 4. 手机键盘弹出时界面不适配

- 新版 iOS 弹出键盘时会把整个页面一起缩小，`window.innerHeight` 和 `visualViewport.height` 同时变小。用两者差值判断键盘是否弹出永远是 0，键盘模式就不会触发。
- 现在的判断：触屏设备上焦点在输入框里就算键盘弹出（`fitNow()` 每次直接检查 `document.activeElement`，不依赖事件里存的状态）。只有真的有一部分页面被键盘挡住时（差值 > 120px，旧版 iOS），才用 `visualViewport` 手动设置高度。
- 键盘模式（`.lesson.kb`）：隐藏顶部栏，变音字母和「检查」按钮合成一行，去掉底部为 Home 横条留的安全区边距（键盘弹出时这段留白没有用，看起来就是按钮下面一大段空白）。
- 答题后让输入框失焦，收起键盘，结果面板才有完整的空间。
- 预览窗格在后台时，浏览器不执行 `requestAnimationFrame`，也不派发焦点事件，测试时要手动派发 `focusin` / `focusout`。

- 主屏幕 App 里键盘弹出过一次后，iOS 可能一直把视口（`innerHeight`、`100dvh`）留得比屏幕矮，整个界面（练习结果面板、主页底栏）被抬高，下面露出一条底色，直到杀掉 App。`lesson.js` 的 `healViewport()` 在输入框失焦和退出练习时检查：视口比记录的最大高度矮，就把 `body` 隐藏再显示一次，逼 WebKit 重新量视口（滚动位置用 `G.app.scroller()` 恢复）。结果面板另有 `.lesson-foot::after` 把颜色延伸到屏幕底，作为兜底。

### 5. 平板顶部有模糊遮挡、顶栏下有一条黑线

- 原因：整页（document）滚动时，iPadOS / iOS 26 会给状态栏下面的内容加模糊，并在吸顶的顶栏下面画一条分隔线。把顶栏改成不透明也去不掉。
- 只在平板（`(pointer: coarse) and (min-width: 701px)`）上让 `html`、`body` 用 `overflow: hidden`，整页不滚动，只让 `#view` 自己滚动；顶栏和侧栏是普通的网格单元格。手机和桌面端照旧整页滚动。
- **手机不能这样做**：主屏幕 App 的整页不能滚动时，iOS 给出的视口高度比屏幕矮，底部导航下面会空出一大段。Fernweh 用 `vpFit()`（`html.vpf`、`--fullh`，并给 body 加 `transform`）专门绕过这个 bug，Umlaut 的手机端直接保持整页滚动。
- iPadOS 状态栏下面还有一段模糊带，比 `safe-area-inset-top` 更高。平板顶栏的上边距用 `26px + var(--st)`，侧栏用 `16px + var(--st)`，不要贴着状态栏放内容。
- 吸顶的章节横幅和顶栏之间有几像素空隙，滚过的内容会从这里露出来。横幅用一层 `var(--bg)` 的向上阴影把空隙盖住，高度是 `--cover`：默认 12px；平板上横幅停在 `#view` 的上内边距之下（竖屏 8px + 12px，横屏 28px + 12px），所以平板设成 48px，多出的部分被 `#view` 裁掉。
- JS 里不要直接用 `window.scrollTo` / `window.scrollY`，统一用 `app.js` 的 `scroller()`，它会返回当前真正在滚动的元素。
- 平板侧栏顶部要留出 `var(--st)`，否则 Logo 会被状态栏压住。

### 6. iOS 键盘上方推荐电话、地址

- iOS 判断输入框该填什么时不看 `aria-label`，而是读输入框前面的文字。题目标题里有「电话」「德国」，它就推荐电话号码或地址（「自动填充联系人」和预测栏）。`autocomplete="off"` 对这个没用。
- 所以每个答案输入框都要有一个真正的 `<label for>`（`lesson.js` 的 `fieldLabel()`，样式 `.sr-only` 看不见），文字用中性的「你的译文」「答案」。新加输入框时也要这样做。
- 输入框上方带上下箭头和 ✓ 的那一条是系统的，网页去不掉。

## CSS 结构

- `css/app.css` 按页面和组件分段：Tokens、Base、Shell（含平板规则）、Chips/cards、Buttons、Learn path、Sheets、Grammar pages、Review、Stats、Words、Settings、Lesson（frame / question / footer and result panel / phones）、Lesson end、Overlays，最后是按下状态和触屏点击区。
- 新样式写进对应的分段，不要在文件末尾追加「vN」补丁块。手机端写进该分段自己的 `@media (max-width: 700px)`。
- 末尾那组 `:active` 规则和 `(pointer: coarse)` 点击区故意放在最后，它们要压过前面同优先级的规则（例如手机底栏当前项的透明背景）。挪动它们之前先核对层叠顺序。
- 大改 CSS 时的验证方法（2026-12 整理时用过）：同一个界面状态下先后套用旧、新两份 CSS，用 `getComputedStyle` 逐个元素比较全部样式；`pointer`、`hover`、`prefers-color-scheme` 这些无法模拟的媒体条件，在两份 CSS 文本里做同样的替换来切换。截图对比发现不了 1px 级别的变化。

## 句子改写题（`u`）

- 格式：`u {改写要求} 原句 | 答案;其他写法 | 中文意思 # 解析`，写在 `js/data/c1-more.js`。要求写成德语短语（`Passiv`、`Nominalstil`、`Mit obwohl` …）。
- 标题先查 `i18n.js` 里有没有这条要求的翻译；没有且以 `Mit ` 开头时，用通用的「用 {w} 改写」。新加的要求如果不是「Mit + 词」，要在 `i18n.js` 里补中文。
- 判分直接用翻译题的 `gradeTranslation`，所以常见的其他写法要写进答案里（分号分隔），用户也可以点「我的答案也对」。
- 单元第一课不出改写题，第二课起最多 2 道，之后最多 3 道。
- `c1-more.js` 里的选择题和填空题可以在解析后面接 ` ~ 中文翻译`，选择题再接 ` ! 理由 | 理由 | 理由`，文件会把它们写进 `G.SENT_ZH` 和 `G.WHY`。

## 找错改错题（`f`）

- 格式：`f 句子（错词用 [方括号]） | 改正;其他写法 | 中文意思 | 英文意思 # 中文解析 ~ 英文解析`，写在 `js/data/fix.js`。每句只能有一个错词，方括号只包一个词（标点放在括号外）。
- 解析后 `ex.q` 是不带括号的原句，`ex.bad` 是错词的位置；`answerText` 把错词换成第一个答案。
- 英文部分放在 `ex.en`，`app.js` 建题目 id 时写进 `G.EN.items`。

## 短文填空（`p`）

- 格式：`p 短文（空写成 ___ 或 ___{提示}） | 第1空;其他写法 / 第2空 / … | 中文意思 | 英文意思 # 中文解析 ~ 英文解析`，写在 `js/data/texts.js`。空的数量要和答案组数一致，否则解析时直接报错。
- `ex.gaps` 是每个空的可接受答案，`ex.a` 是第一组答案用 ` / ` 连起来（给 `fillGaps` 生成正确短文用）。

## 听写暂停

- 听写题的跳过按钮写「不便听」。点了以后这道题不判错、不记录，换成同一句的原题（不在本课时），否则换同单元的其他题（不出配对和听写；单元第一课不出改写、找错、短文）。本课剩下的听写一起换掉；已经答错、等着重做的听写直接算做完。
- 暂停 30 分钟，结束时间存在 localStorage 的 `umlaut.dict.pause`，不放进 `grammatik.v1`，也不导出。`lesson.js` 的 `G.dictPause` 读写它，`G.canDictate()` 已经算上了暂停：单元课、复习都不出听写，到期的听写复习留到暂停结束后。
- 提前恢复：设置里「听写 · 现在恢复」，或者在复习页主动点「听写」练习。

## 错误类型、词卡、速查（v0.5）

- `js/errors.js`：`G.errors.classify(ex, unit, 判分结果, 题目视图)` 在第一次答错时调用（`lesson.js` 的 `answer()`），结果写进 `items[id].ec`。视图提供答案：选择题 `picked()`，填空 `given()`，短文 `given()`（每个空 `{ v, ok }`），组句视图带 `tiles: true`；翻译判分的部分正确结果带 `kind`。新单元要在 `G.errors.UNIT` 里加一项，否则测试失败。
- 词卡：`app.js` 的 `G.cardIndex`，id 是 `'w:' + 词条`，题型 `w`，课程类型 `cards`。故意不放进 `G.itemIndex`：错题本、统计、普通复习都只看 itemIndex。`lesson.js` 里取题目信息一律用 `info(id)`，不要直接写 `G.itemIndex[id]`。`store.js` 对 `w:` 开头的 id 不计入每天的记忆复习名额。
- 新名词加进 `words.js` 时，同时在 `plurals.js` 写复数（不问复数写 `-`），测试会检查。
- 速查数据 `js/data/ref.js`：中文和英文写成 `[中文, English]`，德语格子里 `*…*` 标出词尾。测试会检查行和表头的格数一致、英文里没有中文。
- TestDaF 模拟测验：课程类型 `mock`（`testLike()` 包含它），`G.lesson.start({ kind: 'mock', ids, minutes })` 带时限；抽题 `G.mockPick()`、结束页 `G.onMock()` 在 `app.js`。结束页里带 `data-goto` 的按钮会关掉课程再跳到那个地址。
- `js/data/topics.js` 的格式：选择题和填空题 `# 中文解析 ~ 英文解析 ~ 中文意思 ~ 英文意思`，选择题再接 ` ! 理由 | 理由 | 理由 ! reason | reason | reason`；组句题 `# 中文解析 ~ 英文解析 ~ 英文题目`。

## A1 / A2（v0.6）

- 单元在 `js/data/a1a2.js`，格式同 `topics.js`（中英文写在同一行，选择题带 ` ! 理由`）；配对题写 `m 提示 | 左=右;…`，提示不加花括号。英文讲解在 `js/data/en/a1a2.js`。章节 `A1`、`A2` 在 `chapters.js` 最前面，起点测试从 A1 开始。
- 按 Tian 的要求，A 级听写和翻译更短更少：听写句 3～8 个词（`app.js`），单元课第三课起才出、每课最多 1 道；组句改翻译每课最多 1 道，进阶模式也不加（`lesson.js` 里 `/^A/.test(level)` 的分支）。新写 A 级题目时句子尽量短。
- 已经在学 B 级以后的老用户：`currentUnit()` 从最早有进度的章节开始找，不会被送回 A1；新词卡排序（`pastA()`）把 A 级词放到最后。
- A 级词（`words.js` 里级别 A1/A2）只在 A 级练习里算生词（`vocab.js` 的 `of()`），否则 Kind、Uhr 这种词会在所有 B/C 题里显示成生词。

## 起点测试和学习路径（v0.6.1）

- 起点测试开始前先弹出「你现在大概是什么水平？」（`startPlacement()`）：拖动条选 A1–C1.2 中的一章（默认 B1.1），存在 `placeFrom`。之后在 A1–C1 之间一章一章上下走：`app.js` 的 `G.placeNext(已问, 答错[, 起点])` 每答一题算出下一题，`lesson.js` 的 `next()` 在课程类型 `place` 时调用它并更新进度条总数。每章答对 2 题算会、往上一章，答错 2 题算不会、往下一章，直到「会」和「不会」的章节相邻。每章最多 3 题、8 章，所以最多 24 题（`PLACE_MAX`，也是硬上限）。`G.onPlacement` 用同一套回放（`placeState`）：最高会的章节及以下全部标为完成，下一章开始。题型也跟着变：刚答对出填空题，刚答错出选择题。拖动条上的触摸不会触发底部弹窗的下拉关闭（`swipeToClose` 跳过 `input[type=range]`）。
- 测完回到学习路径时 `glowPath()` 播放动画：从 A1 开始，标为完成的单元一个个变成金色皇冠，页面跟着往下滚，章节横幅的计数跟着加，最后滚到要继续的单元。点屏幕任意处直接跳到结尾；系统开了「减少动态效果」时不播放。
- 学习路径每次显示（启动、切回学习页、练习结束、离开 5 分钟后回到 App）都滚到「继续」的单元：`scrollToCurrent()`。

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
