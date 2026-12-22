/* Static checks for rules that used to live only as prose in AGENTS.md.
   No dependencies:  node tools/lint.js [--base <git ref>]
   Each message says why the rule exists, so the reason travels with the failure instead of a doc.
   Run by .github/workflows/tests.yml on every push and pull request. */
'use strict';
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const exists = (f) => fs.existsSync(path.join(ROOT, f));
const jsFiles = (dir) => fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith('.js')).map((f) => dir + '/' + f);
const APP_JS = jsFiles('js');
const DATA_JS = jsFiles('js/data');

// Known, intentional exceptions: file + a substring of the offending line + the reason.
const ALLOW = [
  { rule: 'js-root-overflow', file: 'js/lesson.js', has: "document.body.style.overflow = 'hidden'", why: 'full-screen lesson overlay (not a sheet); restored on close' },
  { rule: 'js-root-overflow', file: 'js/lesson.js', has: "document.body.style.overflow = ''", why: 'restores the line above' },
  { rule: 'css-root-overflow', file: 'css/app.css', has: '.onboarding body { overflow: hidden; }', why: 'full-screen onboarding, nothing behind it to scroll' },
];
const allowed = (rule, file, line) => ALLOW.some((a) => a.rule === rule && a.file === file && line.includes(a.has));

const problems = [];
function fail(rule, file, line, msg) { problems.push({ rule, where: file + (line ? ':' + line : ''), msg }); }
function eachLine(file, text, fn) { text.split('\n').forEach((l, i) => fn(l, i + 1)); }

// ---------- progress key ----------
// Every learner's progress is stored under this key; renaming it silently wipes everyone's data.
if (!/var KEY = 'grammatik\.v1';/.test(read('js/store.js')))
  fail('store-key', 'js/store.js', 0, "localStorage key must stay 'grammatik.v1' (all user progress lives there). Change the data shape with upgrade() instead.");
if (!read('index.html').includes("localStorage.getItem('grammatik.v1')"))
  fail('store-key', 'index.html', 0, "the inline theme script in <head> must read 'grammatik.v1' (avoids a wrong-colour flash on start).");

// ---------- scrolling ----------
// On tablets the page itself does not scroll (#view does), so window scroll APIs silently do nothing there.
APP_JS.forEach((f) => eachLine(f, read(f), (l, n) => {
  if (/window\.(scrollTo|scrollBy|scroll\(|scrollY|scrollX|pageYOffset|pageXOffset)|document\.(documentElement|body|scrollingElement)\.scrollTop/.test(l))
    fail('window-scroll', f, n, 'use G.app.scroller() (scroller() in app.js): on tablets #view scrolls, not the window.');
  // Locking the background with overflow:hidden on html/body makes desktop jump sideways, resets the
  // scroll position, and iOS Safari ignores it. Sheets lock scroll with non-passive touchmove/wheel handlers.
  if (/(document\.body|documentElement|document\.querySelector\(['"](html|body)['"]\))\.style\.overflow/.test(l) && !allowed('js-root-overflow', f, l))
    fail('js-root-overflow', f, n, 'do not lock scrolling with overflow on html/body (layout jump, scroll reset, ignored by iOS). See the sheet code in app.js: non-passive touchmove/wheel + overscroll-behavior: contain.');
}));

// ---------- CSS ----------
const CSS_FILE = 'css/app.css';
const css = read(CSS_FILE);
// tiny CSS walker: yields { sel, body, media, line } for every style rule
function rules(text) {
  const out = [], stack = [];
  let i = 0, start = 0, line = 1, startLine = 1;
  const clean = text.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
  for (; i < clean.length; i++) {
    const ch = clean[i];
    if (ch === '\n') line++;
    if (ch === '{') {
      const head = clean.slice(start, i).trim();
      if (head.startsWith('@')) { stack.push({ at: head }); start = i + 1; startLine = line; continue; }
      const end = clean.indexOf('}', i);
      out.push({ sel: head, body: clean.slice(i + 1, end), media: stack.map((s) => s.at).join(' '), line: startLine + (clean.slice(start, i).match(/^\s*/)[0].split('\n').length - 1) });
      for (let k = i; k < end; k++) if (clean[k] === '\n') line++;
      i = end; start = i + 1; startLine = line;
      continue;
    }
    if (ch === '}') { stack.pop(); start = i + 1; startLine = line; }
  }
  return out;
}
const R = rules(css);
const cssLines = css.split('\n');
// one type scale (--fs-* in :root) and one way to write labels: sizes and upper case used to drift per component
eachLine(CSS_FILE, css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')), (l, n) => {
  if (/(^|[\s{;])font-size:(?!\s*(?:var\(--fs-|inherit))/.test(l) || /(^|[\s{;])font:[^;]*\d(px|r?em)\b/.test(l))
    fail('css-font-size', CSS_FILE, n, 'use a step of the type scale: font-size: var(--fs-xs … --fs-num), see :root. No other sizes.');
  if (/text-transform:\s*uppercase/.test(l))
    fail('css-uppercase', CSS_FILE, n, 'labels and buttons are written in sentence case in both languages (js/i18n.js), never upper-cased in CSS.');
});
APP_JS.forEach((f) => eachLine(f, read(f), (l, n) => {
  if (/font-size:|\.fontSize\s*=/.test(l)) fail('css-font-size', f, n, 'no inline font sizes: use a class in css/app.css with a step of the type scale.');
}));
const TABLET = '(pointer: coarse) and (min-width: 701px)';
R.forEach((r) => {
  const targetsRoot = r.sel.split(',').some((s) => /(^|\s|>)(html|body)(\.[\w-]+)*\s*$/.test(s.trim()));
  if (targetsRoot && /overflow(-y)?\s*:\s*hidden/.test(r.body) && !r.media.includes(TABLET) && !allowed('css-root-overflow', CSS_FILE, cssLines[r.line - 1] || ''))
    fail('css-root-overflow', CSS_FILE, r.line, 'overflow: hidden on html/body is only for tablets (' + TABLET + '), where #view scrolls. On phones it makes iOS report a short viewport (gap under the tab bar); for sheets it jumps the layout.');
  if (/^\.build \.tile$/.test(r.sel.trim()) && /animation\s*:/.test(r.body) && !/animation\s*:\s*none/.test(r.body))
    fail('css-tile-anim', CSS_FILE, r.line, 'animate only new tiles (.build .tile.enter): moving the placeholder re-inserts tiles and would replay the animation (flicker).');
  if (/\bv\d+\b/.test(r.sel)) fail('css-version-block', CSS_FILE, r.line, 'no version-named patch selectors.');
});
const ruleBody = (sel) => R.filter((r) => r.sel.split(',').map((s) => s.trim()).includes(sel) && !r.media).map((r) => r.body).join(';');
if (!/scrollbar-gutter\s*:\s*stable/.test(ruleBody('html')))
  fail('css-gutter', CSS_FILE, 0, 'html needs scrollbar-gutter: stable, so hiding the scrollbar never shifts the layout.');
if (!/position\s*:\s*relative/.test(ruleBody('.build')))
  fail('css-build-relative', CSS_FILE, 0, '.build must be position: relative: tile drop positions use offsetLeft/offsetTop relative to it.');
if (!/--statusbar\s*:\s*var\(--bg\)/.test(css))
  fail('css-statusbar', CSS_FILE, 0, '--statusbar must equal var(--bg): with black-translucent, iOS picks the clock colour from the page; a different bar colour makes it unreadable.');
// section order: press states and touch targets come after all component sections (they must win the cascade)
const heads = [...css.matchAll(/^\/\* =+ (.+?) =+ \*\//gm)].map((m) => m[1]);
const pi = heads.indexOf('Press states and touch targets');
if (pi < 0 || pi !== heads.length - 1)
  fail('css-press-last', CSS_FILE, 0, "'Press states and touch targets' must be the last ===== section: its :active rules have to win over same-specificity rules above. Put new rules in their component section (phones: that section's own @media (max-width: 700px)), not at the end.");
// nothing may be appended after that section, except press/touch rules and reduced-motion overrides.
// Baseline: the onboarding block (v0.5) was appended there before this check existed; it may stay, not grow.
const pressLine = css.slice(0, css.indexOf('/* ============ Press states')).split('\n').length;
R.filter((r) => r.line > pressLine).forEach((r) => {
  const okPress = /:active\b/.test(r.sel) || r.media.includes('(pointer: coarse)') || r.media.includes('prefers-reduced-motion') || r.sel === '*, *::before, *::after';
  const baseline = r.sel.split(',').every((s) => /^\s*(\.onboard|\.onboarding|\.ob-|from|to|\d+%)/.test(s));
  if (!okPress && !baseline)
    fail('css-press-last', CSS_FILE, r.line, "rule '" + r.sel.slice(0, 40) + "' is after 'Press states and touch targets'. Put it in its component section (phones: that section's @media (max-width: 700px)); the press rules must stay last to win the cascade.");
});
// comments that announce an appended version patch
eachLine(CSS_FILE, css, (l, n) => { if (/\/\*.*\b(v\d+(\.\d+)?\s*(patch|fix|补丁|additions?)|patch\s*v\d+)/i.test(l)) fail('css-version-block', CSS_FILE, n, 'write new styles into their section, not an appended vN patch block.'); });

// ---------- theme / status bar ----------
const app = read('js/app.js');
const theme = (app.match(/function applyTheme\(\)[\s\S]*?\n  \}/) || [''])[0];
if (!/style\.colorScheme/.test(theme) || !/replaceWith/.test(theme))
  fail('theme', 'js/app.js', 0, 'applyTheme() must set documentElement.style.colorScheme and replace the whole <meta name="theme-color"> (some browsers ignore an in-place content change).');
if (!/addEventListener\('change', applyTheme\)/.test(app))
  fail('theme', 'js/app.js', 0, "'auto' theme needs a prefers-color-scheme change listener calling applyTheme(), or the status bar keeps the old colour.");
const head = read('index.html').split('</head>')[0];
if (!(head.indexOf('<script>') >= 0 && head.indexOf('<script>') < head.indexOf('stylesheet')))
  fail('theme', 'index.html', 0, 'the inline theme script must run in <head> before the stylesheet (no flash of the wrong theme).');

// ---------- answer inputs need a real <label for> ----------
// iOS ignores aria-label when guessing what to autofill and reads the text before the field instead
// (question titles mention phones and places → it offers phone numbers and addresses).
[...APP_JS, 'index.html'].forEach((f) => eachLine(f, read(f), (l, n) => {
  const re = /<(input|textarea)\b([^>]*)/g; let m;
  while ((m = re.exec(l))) {
    const attrs = m[2];
    if (m[1] === 'input') {
      const type = (attrs.match(/type="([^"]+)"/) || [, 'text'])[1];
      if (!/^(text|email|number|tel|url|password)$/.test(type)) continue;
    }
    const before = l.slice(0, m.index) + (read(f).split('\n')[n - 2] || '');
    if (!/fieldLabel\(|<label[^>]*\bfor=/.test(before) || !/\bid="/.test(attrs))
      fail('input-label', f, n, 'every text field needs an id and a real <label for> right before it (use fieldLabel() in lesson.js, class sr-only). iOS ignores aria-label and otherwise suggests phone numbers / addresses.');
  }
}));

// ---------- lesson.js: exercises and word cards share the screen ----------
// Only functions that handle plain exercises by construction (dictation, unit picking) may index directly.
(function () {
  const ok = { info: 1, pickForUnit: 1, swapFor: 1 };
  let fn = '';
  eachLine('js/lesson.js', read('js/lesson.js'), (l, n) => {
    const m = l.match(/^\s*function (\w+)\(/);
    if (m && /^  \S/.test(l)) fn = m[1];
    if (/G\.itemIndex\[/.test(l) && !ok[fn])
      fail('lesson-info', 'js/lesson.js', n, 'use info(id), not G.itemIndex[id] (in ' + fn + '): word cards (w:…) live in G.cardIndex, so G.itemIndex[id] is undefined for them.');
  });
})();

// ---------- data files ----------
const i18n = read('js/i18n.js');
const zhBlock = i18n.slice(i18n.indexOf('var ZH'), i18n.indexOf('var EN'));
const enBlock = i18n.slice(i18n.indexOf('var EN'));
const hasKey = (block, k) => block.includes("'" + k.replace(/'/g, "\\'") + "':");
const noComments = (t) => t.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
DATA_JS.forEach((f) => eachLine(f, noComments(read(f)), (l, n) => {
  const s = l.trim();
  // f: exactly one [wrong word], one word inside, punctuation outside
  if (/^f (\{[^}]*\} )?\S/.test(s)) {
    const q = s.split(' | ')[0];
    const br = q.match(/\[[^\]]*\]/g) || [];
    if (br.length !== 1 || /\s|[,.!?;:]/.test(br[0].slice(1, -1)))
      fail('data-f', f, n, 'find-the-error (f): exactly one [bracketed] wrong word, a single word, punctuation outside the brackets.');
  }
  // p: every gap has a {hint}; #kinds are translated in both languages
  if (/^p (\{[^}]*\} )?\S/.test(s)) {
    const text = s.split(' | ')[0];
    if (/___(?!\{)/.test(text)) fail('data-p-hint', f, n, 'short text (p): every gap needs a hint, ___{base form} or ___{#Kind} (see texts.js header).');
    // gap right before a clock time: "gegen" (about) is just as right as "um" (found in 2 of 9 ablation runs)
    const parts = text.split(/___(?:\{[^}]*\})?/), answers = (s.split(' | ')[1] || '').split(' / ');
    parts.slice(1).forEach((after, k) => {
      if (/^\s*\d+([.:]\d+)? Uhr/.test(after) && !/(^|;)\s*gegen\s*($|;)/i.test(answers[k] || '') && !allowed('data-p-clock', f, l))
        fail('data-p-clock', f, n, 'gap ' + (k + 1) + ' is before a clock time: accept gegen as well (um;gegen), or learners who write gegen are marked wrong.');
    });
    [...text.matchAll(/___\{(#[^}]+)\}/g)].forEach((m) => {
      if (!hasKey(zhBlock, m[1]) || !hasKey(enBlock, m[1])) fail('data-p-kind', f, n, "hint kind '" + m[1] + "' needs a translation in js/i18n.js (ZH and EN).");
    });
  }
  // u: the {task} is translated, unless it is "Mit <word>" (generic title)
  const u = s.match(/^u \{([^}]+)\}/);
  if (u && !/^Mit /.test(u[1]) && (!hasKey(zhBlock, u[1]) || !hasKey(enBlock, u[1])))
    fail('data-u-task', f, n, "rewrite task '" + u[1] + "' needs a title in js/i18n.js (ZH and EN); only 'Mit …' tasks get the generic title.");
}));

// ---------- root instructions stay small ----------
// In the ablation (eval/RESULTS.md) the full 17 KB AGENTS.md scored no better than this short one, and 2 of 3
// agents given the long file copied code facts back into it. New rules go into this file or tests, not prose.
if (Buffer.byteLength(read('AGENTS.md')) > 1500)
  fail('agents-size', 'AGENTS.md', 0, 'AGENTS.md is over 1500 bytes. Turn the new rule into a check here or in tools/run-tests.js (the message carries the reason), or put the explanation as a comment next to the code it explains.');

// ---------- cache version ----------
// sw.js is cache-first: without a new CACHE name, installed apps never download changed files.
(function () {
  const i = process.argv.indexOf('--base');
  let base = i > 0 ? process.argv[i + 1] : null;
  try {
    if (!base) base = execSync('git merge-base HEAD origin/main', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch (e) { return; }
  try {
    const changed = execSync('git diff --name-only ' + base + " -- . ':!*.md' ':!.github' ':!tools' ':!tests.html' ':!eval'", { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    if (!changed) return;
    const old = (execSync('git show ' + base + ':sw.js', { cwd: ROOT }).toString().match(/umlaut-v\d+/) || [])[0];
    const now = (read('sw.js').match(/umlaut-v\d+/) || [])[0];
    if (old === now) fail('cache-bump', 'sw.js', 0, 'app files changed (' + changed.split('\n').join(', ') + ') but CACHE is still ' + now + '. Raise it, or installed apps never get the change (sw.js is cache-first).');
  } catch (e) { /* no git history: skip */ }
})();

if (problems.length) {
  problems.forEach((p) => console.log('✗ [' + p.rule + '] ' + p.where + '\n    ' + p.msg));
  console.log('\n' + problems.length + ' problem(s).');
  process.exit(1);
}
console.log('lint: ok');
