// Walks a walkthrough's guided tour in headless Chrome at several window sizes and
// reports, per size, whether the hint covers the control its step asks for
// (targetHit) or the element it must keep clear (avoidHit), any horizontal
// overflow, and the console's errors. For the walkthroughs on the shared
// tour-engine.js (its targetHit and avoidHit hooks; PROVENANCE 79, 80).
//
//   node tools/tour-check.mjs <walkthrough url> <outdir>
//   env: SIZES="1440x900,1280x800,1180x820,1100x800,899x900,768x1024m,375x812m" (m = phone or tablet)
//        SETTLE=2000 (ms the hint gets to settle before each action)
//        SHOTS="event,frame" (step ids to screenshot into <outdir>)   PORT=9351
//
// Run it headless, not in the app's browser pane: a hidden pane slows the page's
// timers, so hints land late and the hooks read true on a page that is fine.
// Each step: Next on a step that only shows, Skip where the step offers it,
// otherwise a click on the step's target. One line per size. No dependencies: Node >= 22.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync, existsSync } from "node:fs";

const [,, URL_, OUT] = process.argv;
if (!URL_ || !OUT) { console.error("usage: node tools/tour-check.mjs <walkthrough url> <outdir>"); process.exit(2); }
// Google's chrome-headless-shell when it is installed: the Chrome app shows in the Dock at every start,
// and starts that overlap crash it with a "Google Chrome cannot be opened" dialog (2026-12-17).
const HEADLESS_SHELL = `${process.env.HOME}/.local/share/chrome-headless-shell/current/chrome-headless-shell`;
const CH = existsSync(HEADLESS_SHELL) ? HEADLESS_SHELL : "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = +(process.env.PORT || 9351);
const SETTLE = +(process.env.SETTLE || 2000);
const SIZES = (process.env.SIZES || "1440x900,1280x800,1180x820,1100x800,899x900,768x1024m,375x812m").split(",");
const SHOTS = (process.env.SHOTS || "").split(",").filter(Boolean);
mkdirSync(OUT, { recursive: true });
const chrome = spawn(CH, ["--headless=new", "--use-mock-keychain", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--disable-extensions", "--disable-sync", `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${OUT}/../chrome-profile-${PORT}`, "--window-size=1440,900", "--hide-scrollbars", "about:blank"],
  { stdio: "ignore" });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function targets() {
  for (let i = 0; i < 60; i++) { try { const r = await fetch(`http://127.0.0.1:${PORT}/json`); return await r.json(); } catch { await sleep(250); } }
  throw new Error("chrome did not start on port " + PORT);
}
let failed = false;
try {
  const page = (await targets()).find(t => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = new Map(); const logs = [];
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    if (msg.method === "Runtime.consoleAPICalled" && (msg.params.type === "error" || msg.params.type === "warning"))
      logs.push(`[console.${msg.params.type}] ` + msg.params.args.map(a => a.value ?? a.description).join(" "));
    if (msg.method === "Runtime.exceptionThrown") logs.push("[exception] " + (msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text));
    if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") logs.push("[log] " + msg.params.entry.text + " " + (msg.params.entry.url || ""));
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, (m) => m.error ? rej(new Error(method + ": " + JSON.stringify(m.error))) : res(m.result)); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error("eval: " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)); return r.result.value; };
  await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable");

  const driver = `
window.__qa = { done: false, out: [], err: null, shotReq: null };
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  try {
    const T = (window.DEMO && window.DEMO.tour) || window.__tour;
    const gs = document.getElementById('gate-start');
    if (gs && !gs.closest('[hidden]')) gs.click(); else T.start();
    let lastI = -1;
    for (let guard = 0; guard < 80; guard++) {
      const t0 = Date.now();
      while (Date.now() - t0 < 20000) {
        if (!T.active) break;
        if (!T.el.hidden && T.target && T.i !== lastI) {
          let want = null;
          try { want = T.step().target && T.step().target(); } catch (e) { want = null; }
          if (!want || T.target === want) break;
        }
        await sleep(120);
      }
      if (!T.active) break;
      if (T.el.hidden || T.i === lastI) { window.__qa.err = 'stuck at ' + T.stepId(); break; }
      await sleep(${SETTLE});
      const st = T.step();
      window.__qa.out.push({ id: st.id, targetHit: st.passive ? false : T.targetHit(), avoidHit: T.avoidHit ? T.avoidHit() : null,
        over: Math.round(document.documentElement.scrollWidth - innerWidth) });
      if (${JSON.stringify(SHOTS)}.indexOf(st.id) !== -1) { window.__qa.shotReq = st.id; while (window.__qa.shotReq) await sleep(100); }
      lastI = T.i;
      if (st.passive) T.next(); else if (st.auto) T.skip(); else T.target.click();
    }
  } catch (e) { window.__qa.err = String(e && e.stack || e); }
  window.__qa.done = true;
})();
'started';`;

  for (const s of SIZES) {
    const m = s.match(/^(\d+)x(\d+)(m?)$/); if (!m) throw new Error("bad size " + s);
    const w = +m[1], h = +m[2], mob = !!m[3];
    logs.length = 0;
    await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: mob });
    await send("Page.navigate", { url: URL_ });
    await sleep(2200);
    await ev(driver);
    const t0 = Date.now();
    while (Date.now() - t0 < 300000) {
      const st = JSON.parse(await ev(`JSON.stringify({d: window.__qa.done, s: window.__qa.shotReq})`));
      if (st.s) { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(`${OUT}/${w}x${h}-${st.s}.png`, Buffer.from(r.data, "base64")); await ev(`window.__qa.shotReq = null`); }
      if (st.d) break;
      await sleep(250);
    }
    const q = JSON.parse(await ev(`JSON.stringify(window.__qa)`));
    const errs = logs.filter(l => !/favicon\.ico/.test(l));
    const bad = q.err || !q.done || errs.length || q.out.some(o => o.targetHit || o.avoidHit || o.over > 0);
    if (bad) failed = true;
    console.log(`${s}: ${q.out.length} steps [${q.out.map(o => o.id + (o.targetHit ? ":T" : "") + (o.avoidHit ? ":A" : "")).join(" ")}] err=${q.err} overflowX=${Math.max(0, ...q.out.map(o => o.over))} console=${errs.length}${bad ? "  <-- check" : ""}`);
    errs.forEach(l => console.log("    " + l));
  }
  ws.close();
} finally {
  chrome.kill();
}
process.exit(failed ? 1 : 0);
