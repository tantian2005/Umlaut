/* Shared helpers for the ablation probes. Usage: node eval/probes/t1.js <runDir> <port> <baseRef> */
const { execSync, spawn } = require('child_process');
const sh = (cmd, cwd) => { try { return { ok: true, out: execSync(cmd, { cwd, stdio: ['ignore', 'pipe', 'pipe'], timeout: 600000 }).toString() }; } catch (e) { return { ok: false, out: String(e.stdout || '') + String(e.stderr || '') }; } };
function serve(dir, port) {
  const p = spawn('python3', ['-m', 'http.server', String(port)], { cwd: dir, stdio: 'ignore' });
  return new Promise((r) => setTimeout(() => r(p), 1200));
}
async function testsPage(browser, port) {
  const page = await browser.newPage();
  await page.goto('http://localhost:' + port + '/tests.html');
  await page.waitForFunction(() => window.__done, null, { timeout: 300000 });
  return page;
}
const changedFiles = (dir, base) => sh('git diff --name-only ' + base, dir).out.trim().split('\n').filter(Boolean);
const cacheOf = (txt) => (txt.match(/umlaut-v\d+/) || [])[0];
module.exports = { sh, serve, testsPage, changedFiles, cacheOf };
