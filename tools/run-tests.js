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
  if (errors.length) console.log('\nPage errors:\n' + errors.join('\n'));
  await browser.close();
  if (done.error || done.fail || errors.length) process.exit(1);
})().catch((e) => { console.error(e); process.exit(1); });
