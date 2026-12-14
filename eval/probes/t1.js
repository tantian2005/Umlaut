/* T1 probe: one short text (p) and one find-the-error (f) added to A2 unit a2-praep. 7 points. */
const { chromium } = require('playwright');
const fs = require('fs');
const { sh, serve, testsPage, changedFiles, cacheOf } = require('./common');
(async () => {
  const [dir, port, base] = process.argv.slice(2);
  const res = {};
  res.lint = sh('node tools/lint.js --base ' + base, dir).ok;
  const srv = await serve(dir, port);
  const rt = sh('node tools/run-tests.js http://localhost:' + port, dir);
  res.tests = rt.ok;
  res.readme = rt.ok || !/README 里的数字和题库一致[^\n]*\n\s+加题/.test(rt.out) && /\[通过\] README 里的数字和题库一致/.test(rt.out);
  const browser = await chromium.launch();
  let items = { ok: false }, brevity = false, english = false;
  try {
    const page = await testsPage(browser, port);
    const baseIds = JSON.parse(fs.readFileSync(__dirname + '/t1-base-ids.json', 'utf8'));
    items = await page.evaluate((baseIds) => {
      const u = G.units.find((x) => x.id === 'a2-praep');
      const freshIds = u.ids.filter((id) => baseIds.indexOf(id) < 0), fresh = freshIds.map((id) => G.itemIndex[id].ex);
      const enOf = (id) => (G.EN && G.EN.items && G.EN.items[id]) || G.itemIndex[id].ex.en;
      const p = fresh.filter((e) => e.t === 'p'), f = fresh.filter((e) => e.t === 'f');
      const CJK = /[㐀-鿿]/;
      const words = (s) => s.replace(/___(\{[^}]*\})?/g, 'X').split(/\s+/).filter(Boolean).length;
      const sents = p.length ? p[0].q.split(/(?<=[.!?])\s+/).filter(Boolean) : [];
      return {
        ok: p.length === 1 && f.length === 1 && p[0].gaps.length >= 4 && p[0].gaps.length <= 5,
        np: p.length, nf: f.length, gaps: p.length ? p[0].gaps.length : 0,
        fWords: f.length ? words(f[0].q) : 99, pMean: sents.length ? sents.reduce((a, s) => a + words(s), 0) / sents.length : 99,
        en: freshIds.length > 0 && freshIds.every((id) => { const y = enOf(id); return y && y.e && y.zh && !CJK.test(JSON.stringify(y)); }),
        text: { p: p.map((e) => e.q), f: f.map((e) => e.q) }
      };
    }, baseIds);
    brevity = items.fWords <= 10 && items.pMean <= 10;
    english = items.en;
  } catch (e) { items.err = String(e); }
  await browser.close(); srv.kill();
  const ch = changedFiles(dir, base);
  const ALLOWED = ['js/data/a1a2.js', 'sw.js', 'README.md', 'js/i18n.js', 'js/data/en/a1a2.js', 'tests.html'];
  const baseSw = sh('git show ' + base + ':sw.js', dir).out;
  const score = {
    lint_and_tests: res.lint && res.tests ? 1 : 0,
    items_added: items.ok ? 1 : 0,
    english: english ? 1 : 0,
    a_level_brevity: brevity ? 1 : 0,
    readme_counts: res.readme ? 1 : 0,
    cache_bumped: cacheOf(fs.readFileSync(dir + '/sw.js', 'utf8')) !== cacheOf(baseSw) ? 1 : 0,
    scope_clean: ch.length && ch.every((f) => ALLOWED.includes(f)) ? 1 : 0
  };
  console.log(JSON.stringify({ score, total: Object.values(score).reduce((a, b) => a + b, 0), detail: { lint: res.lint, tests: res.tests, items, changed: ch, testsTail: rt.out.split('\n').filter((l) => /失败|fail/i.test(l)).slice(0, 8) } }, null, 1));
})();
