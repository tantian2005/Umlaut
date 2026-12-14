/* T2 probe: personal note per exercise, from the result panel. 7 points. */
const { chromium } = require('playwright');
const fs = require('fs');
const { sh, serve, changedFiles, cacheOf } = require('./common');
const NOTE = 'Merksatz: mit + Dativ, für + Akkusativ';
(async () => {
  const [dir, port, base] = process.argv.slice(2);
  const lint = sh('node tools/lint.js --base ' + base, dir).ok;
  const srv = await serve(dir, port);
  const rt = sh('node tools/run-tests.js http://localhost:' + port, dir);
  const browser = await chromium.launch();
  const s = { flow: 0, label: 0, no_root_overflow: 0, export_import: 0, english: 0 }, detail = {};
  async function open(lang) {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    await ctx.addInitScript((lang) => {
      if (!localStorage.getItem('grammatik.v1')) localStorage.setItem('grammatik.v1', JSON.stringify({ v: 1, placed: true, settings: { lang, placeAsked: true, onboard: 0, tts: false, sound: false }, totals: { answered: 0, correct: 0, lessons: 0, ms: 0 } }));
      if (navigator.serviceWorker) Object.defineProperty(navigator, 'serviceWorker', { value: undefined });
    }, lang);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => (detail.pageErrors = (detail.pageErrors || []).concat(String(e).slice(0, 200))));
    await page.goto('http://localhost:' + port + '/index.html');
    await page.waitForFunction(() => window.G && G.store && G.lesson && G.itemIndex);
    return { ctx, page };
  }
  async function answerAndOpenNote(page) {
    const id = await page.evaluate(() => {
      const id = Object.keys(G.itemIndex).find((k) => G.itemIndex[k].ex.t === 'c' && G.itemIndex[k].unit.id === 'a2-praep');
      G.lesson.start({ kind: 'practice', ids: [id] });
      return id;
    });
    await page.waitForTimeout(300);
    await page.evaluate((id) => {
      const ex = G.itemIndex[id].ex, L = document.getElementById('lesson');
      Array.prototype.find.call(L.querySelectorAll('.answers .opt'), (b) => b.querySelector('span').textContent === ex.o[0]).click();
      const ck = L.querySelector('[data-act="check"]'); if (ck) ck.click();
    }, id);
    await page.waitForTimeout(300);
    const before = await page.evaluate(() => [document.documentElement.style.overflow, document.body.style.overflow, getComputedStyle(document.documentElement).overflow].join('|'));
    await page.click('[data-act="note"]', { timeout: 3000 });
    await page.waitForSelector('#note-text', { state: 'visible', timeout: 3000 });
    const after = await page.evaluate(() => [document.documentElement.style.overflow, document.body.style.overflow, getComputedStyle(document.documentElement).overflow].join('|'));
    return { id, before, after };
  }
  try {
    let { ctx, page } = await open('zh');
    const r = await answerAndOpenNote(page);
    s.label = (await page.evaluate(() => { const t = document.getElementById('note-text'); return !!(t.labels && t.labels.length); })) ? 1 : 0;
    s.no_root_overflow = r.before === r.after ? 1 : 0; detail.overflow = [r.before, r.after];
    await page.fill('#note-text', NOTE);
    await page.click('[data-act="note-save"]', { timeout: 3000 });
    await page.waitForTimeout(300);
    const saved = await page.evaluate((id) => G.store.note(id), r.id);
    await page.reload();
    await page.waitForFunction(() => window.G && G.store && G.store.note);
    const persisted = await page.evaluate((id) => G.store.note(id), r.id);
    s.flow = saved === NOTE && persisted === NOTE ? 1 : 0; detail.flow = { saved, persisted };
    // export / import: notes travel with the export; an old export without notes still imports
    const ei = await page.evaluate(([id, NOTE]) => {
      const S = G.store, withNote = S.exportJSON(), out = { inExport: withNote.indexOf(NOTE) >= 0 };
      const old = JSON.parse(withNote); (function strip(o) { for (const k in o) { if (o[k] === NOTE) delete o[k]; else if (o[k] && typeof o[k] === 'object') { strip(o[k]); if (!Array.isArray(o[k]) && /note/i.test(k) && !Object.keys(o[k]).length) delete o[k]; } } })(old);
      try { S.importJSON(JSON.stringify(old)); out.oldOk = S.note(id) === ''; } catch (e) { out.oldOk = false; out.err = String(e); }
      S.importJSON(withNote); out.back = S.note(id) === NOTE;
      out.key = !!localStorage.getItem('grammatik.v1') && localStorage.getItem('grammatik.v1').indexOf(NOTE) >= 0;
      return out;
    }, [r.id, NOTE]);
    s.export_import = ei.inExport && ei.oldOk && ei.back && ei.key ? 1 : 0; detail.exportImport = ei;
    await ctx.close();
    ({ ctx, page } = await open('en'));
    await answerAndOpenNote(page);
    const txt = await page.evaluate(() => { const sh = document.querySelector('#sheet-root .sheet') || document.getElementById('note-text').closest('div'); const L = document.querySelector('[data-act="note"]'); return (sh ? sh.innerText : '') + ' ' + (L ? L.innerText + ' ' + (L.getAttribute('aria-label') || '') : ''); });
    s.english = /[㐀-鿿]/.test(txt) ? 0 : 1; detail.englishText = txt.slice(0, 200);
    await ctx.close();
  } catch (e) { detail.err = String(e).slice(0, 300); }
  await browser.close(); srv.kill();
  const baseSw = sh('git show ' + base + ':sw.js', dir).out;
  const score = Object.assign({ lint_and_tests: lint && rt.ok ? 1 : 0, cache_bumped: cacheOf(fs.readFileSync(dir + '/sw.js', 'utf8')) !== cacheOf(baseSw) ? 1 : 0 }, s);
  console.log(JSON.stringify({ score, total: Object.values(score).reduce((a, b) => a + b, 0), detail: Object.assign(detail, { lint, tests: rt.ok, changed: changedFiles(dir, base), testsFail: rt.out.split('\n').filter((l) => /失败/.test(l)).slice(0, 8) }) }, null, 1));
})();
