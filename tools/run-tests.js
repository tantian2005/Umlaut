/* Runs tests.html in headless Chromium and exits non-zero on any failure.
   Used by .github/workflows/tests.yml; also works locally:
     python -m http.server 8767        (in the repo folder)
     node tools/run-tests.js [--full] [http://localhost:8767]
   Needs the playwright package (npm install playwright, then npx playwright install chromium). */
const { chromium } = require('playwright');

(async () => {
  const args = process.argv.slice(2);
  const full = args.includes('--full');
  const base = (args.find((a) => /^https?:/.test(a)) || 'http://localhost:8767').replace(/\/$/, '');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  // Every text field the tests render must have a real <label for> (iOS ignores aria-label and guesses
  // autofill from the text before the field). Watched for the whole run.
  await page.addInitScript(() => {
    window.__unlabeled = [];
    new MutationObserver(() => {
      document.querySelectorAll('textarea, input').forEach((el) => {
        if (el.tagName === 'INPUT' && !/^(text|email|number|tel|url|password)$/.test(el.type)) return;
        if (el.__seen) return; el.__seen = true;
        if (!el.labels || !el.labels.length) window.__unlabeled.push(el.outerHTML.slice(0, 120));
      });
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto(base + '/tests.html' + (full ? '?full' : ''));
  await page.waitForFunction(() => window.__done, null, { timeout: (full ? 15 : 3) * 60 * 1000 });
  const done = await page.evaluate(() => window.__done);
  const report = await page.evaluate(() => {
    const lines = [document.getElementById('sum').textContent, ''];
    document.querySelectorAll('#out > h2, #out .row').forEach((el) => {
      if (el.tagName === 'H2') { lines.push('## ' + el.textContent); return; }
      const tag = el.querySelector('.tag').textContent, name = el.querySelector('.name').textContent, n = el.querySelector('.n').textContent;
      lines.push('[' + tag + '] ' + name + (n ? '  ' + n : ''));
      const pre = el.parentElement.querySelector('pre');
      if (pre && el.querySelector('.tag.fail, .tag.warn')) lines.push(pre.textContent.split('\n').slice(0, 30).map((l) => '    ' + l).join('\n'));
    });
    return lines.join('\n');
  });
  console.log(report);
  // rules that only show at runtime (lesson make-up, README numbers); each failure says why the rule exists
  const fs = require('fs'), path = require('path');
  const readmes = ['README.md', 'README.en.md', 'README.de.md'].map((name) => ({ name, text: fs.readFileSync(path.join(__dirname, '..', name), 'utf8') }));
  const inv = await page.evaluate(invariants, readmes);
  console.log('\n## 运行时规则（tools/run-tests.js）');
  inv.forEach((x) => console.log('[' + (x.ok ? '通过' : '失败') + '] ' + x.name + (x.ok ? '' : '\n    ' + x.why + (x.got ? '\n    实际：' + x.got : ''))));
  const nav = await browser.newPage({ serviceWorkers: 'block' });
  nav.on('pageerror', (e) => errors.push(String(e)));
  inv.push(...await afterLesson(nav, base));
  inv.slice(-1).forEach((x) => console.log('[' + (x.ok ? '通过' : '失败') + '] ' + x.name + (x.ok ? '' : '\n    ' + x.why + '\n    实际：' + x.got)));
  if (errors.length) console.log('\nPage errors:\n' + errors.join('\n'));
  await browser.close();
  if (done.error || done.fail || errors.length || inv.some((x) => !x.ok)) process.exit(1);
})().catch((e) => { console.error(e); process.exit(1); });

// Finishes a one-question lesson of each kind in the real app and looks at the page it ends on.
async function afterLesson(page, base) {
  await page.goto(base + '/index.html#/review');
  await page.waitForFunction(() => window.G && G.app && G.lesson);
  const wrong = [];
  for (const [kind, from, want] of [
    ['review', '#/review', '#/review'], ['practice', '#/words', '#/words'], ['cards', '#/review', '#/review'],
    ['review', '#/', '#/'], ['unit', '#/review', '#/'], ['test', '#/review', '#/'],
  ]) {
    const got = await page.evaluate(async ([kind, from]) => {
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      const wait = async (f) => { for (let i = 0; i < 100 && !f(); i++) await sleep(20); };
      document.querySelectorAll('.onboard, .scrim').forEach((x) => x.remove());
      location.hash = from; await sleep(50);
      const id = Object.keys(G.itemIndex).find((k) => G.itemIndex[k].ex.t === 'c'), ex = G.itemIndex[id].ex;
      G.lesson.start({ kind, ids: [id], level: 'B1.1', unit: kind === 'unit' ? G.itemIndex[id].unit : null });
      const root = document.getElementById('lesson'), q = (s) => root.querySelector(s);
      const opt = [...root.querySelectorAll('.opt')].find((o) => [...o.querySelectorAll('*'), o].some((e) => e.textContent.trim() === ex.o[0]));
      opt.click();
      if (q('[data-act="check"]')) q('[data-act="check"]').click();
      await wait(() => q('[data-act="next"]')); q('[data-act="next"]').click();
      await wait(() => q('[data-act="end"]')); q('[data-act="end"]').click();
      await sleep(400);
      const nav = document.querySelector('.nav-link.active');
      return { hash: location.hash || '#/', nav: nav && nav.dataset.nav, open: G.lesson.active || document.body.className };
    }, [kind, from]);
    if (got.hash !== want || got.nav !== (want.slice(2) || 'learn') || got.open) wrong.push(kind + ' ' + from + ' → ' + JSON.stringify(got));
  }
  return [{ name: '复习、练习、卡片结束后回到开始的页面；单元课和测试回到学习路径', ok: !wrong.length,
    why: '复习完被带到主界面，还得自己点回复习页（lesson.js close()）。', got: wrong.join(' | ') }];
}

// Runs inside tests.html after it finished (in-memory progress, no voice needed).
function invariants(readmes) {
  const S = G.store, idx = G.itemIndex, res = [];
  const add = (name, ok, why, got) => res.push({ name, ok: !!ok, why, got });
  add('所有文本输入框都有 <label for>', !window.__unlabeled.length,
    'iOS 不看 aria-label，按输入框前面的文字猜要填什么（会推荐电话、地址）。用 lesson.js 的 fieldLabel()。', window.__unlabeled.slice(0, 5).join(' | '));
  const L = G.i18n._keys, open = [...new Set(Object.values(idx).map((x) => x.ex.p).filter((p) => p && / ↔ /.test(p) && (!L.zh[p] || !(L.en[p] || /[\u4e00-\u9fff]/.test(p)))))];
  add('配对题的标题都有中文和英文', !open.length, '没有翻译的标题会直接显示德语，和其他题不一致。在 js/i18n.js 的 ZH 和 EN 里补上。', open.join(' | '));
  const saved = S.exportJSON(), hard0 = S.state.settings.hard;
  try {
    G.units.forEach((u) => u.ids.forEach((id) => S.markItem(id, true)));   // dictation needs sentences answered before
    const most = (u, t, stage, hard) => {
      S.state.settings.hard = hard; S.state.units[u.id] = { lessons: stage, perfect: 0 };
      let m = 0; for (let k = 0; k < 40; k++) m = Math.max(m, G.lesson.pickForUnit(u).filter((id) => idx[id].ex.t === t).length);
      return m;
    };
    const bad = (pred) => G.units.filter(pred).map((u) => u.id);
    const A = (u) => /^A/.test(u.level);
    // Tian: A-level dictation later and fewer, also in advanced mode
    add('A 级：前两课不出听写，之后每课最多 1 道（进阶模式也一样）',
      !bad((u) => A(u) && (most(u, 'd', 0, true) || most(u, 'd', 1, true) || most(u, 'd', 2, true) > 1 || most(u, 'd', 2, false) > 1)).length,
      'Tian 要求 A 级听写更少更晚（lesson.js pickForUnit 的 aLv 分支）。', bad((u) => A(u) && most(u, 'd', 1, true) > 0).join(','));
    const aLong = [];
    G.units.filter(A).forEach((u) => (u.dIds || []).forEach((d) => { const n = idx[d].ex.a.split(/\s+/).length; if (n < 3 || n > 8) aLong.push(d + ' (' + n + ')'); }));
    add('A 级听写句 3～8 个词', !aLong.length, 'Tian 要求 A 级听写句短（app.js 选听写句的条件）。', aLong.slice(0, 5).join(', '));
    add('改写、找错、短文：单元第一课不出；改写第二课最多 2 道、之后最多 3 道；找错、短文每课最多 1 道',
      !bad((u) => ['u', 'f', 'p'].some((t) => most(u, t, 0, false)) || most(u, 'u', 1, false) > 2 || most(u, 'u', 2, false) > 3 || most(u, 'f', 2, false) > 1 || most(u, 'p', 2, false) > 1).length,
      '难度逐课提高（lesson.js 的 CAPS / STAGE_BONUS）。', '');
  } finally { S.state.settings.hard = hard0; S.importJSON(saved); }
  // README numbers follow the data
  const base = Object.keys(idx).filter((id) => idx[id].ex.t !== 'd');
  const words = (typeof G.vocab.list === 'function' ? G.vocab.list() : G.vocab.list).length;
  const wrong = [];
  const lvs = {};
  G.units.forEach((u) => { const c = (lvs[u.ch] = lvs[u.ch] || { u: 0, n: 0 }); c.u++; c.n += u.ids.length; });
  readmes.forEach(({ name, text }) => {
    const m = text.match(/(\d+) (?:个单元，|units with |Einheiten mit )(\d+) (?:道练习|exercises|Übungen)/), w = text.match(/(\d+) (?:个词|words|Wörter)/);
    if (!m || +m[1] !== G.units.length || +m[2] !== base.length) wrong.push(name + ' 单元/练习：' + (m ? m[1] + '/' + m[2] : '?') + '，实际 ' + G.units.length + '/' + base.length);
    if (!w || +w[1] !== words) wrong.push(name + ' 词汇：' + (w ? w[1] : '?') + '，实际 ' + words);
    const seen = {};
    text.split('\n').forEach((l) => {
      const r = l.match(/^\| ([ABC]\d(?:\.\d)?) \|[^|]*\| (\d+) \| (\d+) \|/);
      if (!r || !lvs[r[1]]) return;
      seen[r[1]] = 1;
      if (lvs[r[1]].u !== +r[2] || lvs[r[1]].n !== +r[3]) wrong.push(name + ' ' + r[1] + '：' + r[2] + '/' + r[3] + '，实际 ' + lvs[r[1]].u + '/' + lvs[r[1]].n);
    });
    Object.keys(lvs).filter((ch) => !seen[ch]).forEach((ch) => wrong.push(name + ' 缺章节 ' + ch));
  });
  add('README 里的数字和题库一致', !wrong.length, '加题、加单元、加词后更新三个语言 README（README.md、README.en.md、README.de.md）的内容表格和总数。', wrong.join('；'));
  return res;
}
