#!/usr/bin/env node
/* Stage the site for publishing: only the files the page references, with every
   code comment removed, so nothing internal is readable in the page source.

   Run from anywhere:
     node --expose-internals tools/stage-publish.js [--out .work/stage]

   What it does:
   1. Follows references from site/index.html (scripts, styles, images, fonts)
      to a closed set of files. Nothing unreferenced is staged, and nothing in
      site.manifest.json's publish.neverInArtifact.
   2. Copies them to the stage, stripping comments from .js (by the parser's own
      comment ranges, then checking that the token stream is unchanged), .css,
      .html and .svg.
   3. Builds data/links.js with tools/site_links.py and strips it the same way.
   4. Writes <stage>/../stage-files.json: [{ as, path }] for the publish call.
   Exit 1 on any file that cannot be stripped safely. */
"use strict";
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

let acorn;
try { acorn = require("internal/deps/acorn/acorn/dist/acorn"); }
catch (e) { console.error("stage-publish: run with `node --expose-internals` (needs Node's bundled parser)"); process.exit(3); }

const ROOT = path.resolve(__dirname, "..");
const SITE = path.join(ROOT, "site");
const outArg = process.argv.indexOf("--out");
const STAGE = path.resolve(ROOT, outArg > -1 ? process.argv[outArg + 1] : ".work/stage");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "site.manifest.json"), "utf8"));
const NEVER = new Set((manifest.publish && manifest.publish.neverInArtifact) || []);
const TEXT = /\.(html|js|css|json|svg)$/i;
const REF = /["'(=\s]((?:\.{0,2}\/)?[A-Za-z0-9_\-./]+\.(?:js|css|json|svg|jpg|jpeg|png|webp|woff2?|ttf|html))(?=["')\s?#])/g;

function walk(dir, out) {
  for (const name of fs.readdirSync(dir)) {
    if (name === ".DS_Store") continue;
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p, out); else out.add(path.relative(SITE, p).split(path.sep).join("/"));
  }
  return out;
}

function closure() {
  const all = walk(SITE, new Set());
  const seen = new Set();
  const queue = ["index.html"];
  while (queue.length) {
    const rel = queue.pop();
    if (seen.has(rel) || !all.has(rel) || NEVER.has(rel)) continue;
    seen.add(rel);
    if (!TEXT.test(rel)) continue;
    const text = fs.readFileSync(path.join(SITE, rel), "utf8");
    const base = path.posix.dirname(rel);
    let m;
    REF.lastIndex = 0;
    while ((m = REF.exec(text))) {
      for (const cand of [path.posix.normalize(path.posix.join(base, m[1])), path.posix.normalize(m[1].replace(/^\/+/, ""))]) {
        if (all.has(cand) && !seen.has(cand)) queue.push(cand);
      }
    }
  }
  return [...seen].sort();
}

function tokens(code) {
  const out = [];
  for (const t of acorn.tokenizer(code, { ecmaVersion: "latest", sourceType: "script", allowHashBang: true })) {
    out.push(t.type.label + "\u0000" + (t.value === undefined ? "" : String(t.value)));
  }
  return out.join("\u0001");
}

function stripJs(code, label) {
  const ranges = [];
  acorn.parse(code, { ecmaVersion: "latest", sourceType: "script", allowHashBang: true, onComment: (block, text, start, end) => ranges.push([start, end]) });
  let out = "", at = 0;
  for (const [s, e] of ranges) { out += code.slice(at, s); at = e; }
  out += code.slice(at);
  out = out.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n");
  if (tokens(out) !== tokens(code)) throw new Error(label + ": tokens changed after stripping comments");
  return out;
}

function stripCss(code) {
  let out = "", i = 0, quote = "";
  while (i < code.length) {
    const c = code[i];
    if (quote) { out += c; if (c === "\\") { out += code[i + 1] || ""; i += 2; continue; } if (c === quote) quote = ""; i++; continue; }
    if (c === '"' || c === "'") { quote = c; out += c; i++; continue; }
    if (c === "/" && code[i + 1] === "*") { const end = code.indexOf("*/", i + 2); if (end < 0) throw new Error("unclosed CSS comment"); i = end + 2; continue; }
    out += c; i++;
  }
  return out.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n");
}

function stripHtml(code, label) {
  const kept = [];
  /* inline scripts and styles first, so a comment marker inside them is theirs */
  let out = code.replace(/(<script(?![^>]*\ssrc=)[^>]*>)([\s\S]*?)(<\/script>)/gi, (all, open, body, close) => { kept.push(open + stripJs(body, label + " inline script") + close); return "\u0002" + (kept.length - 1) + "\u0003"; });
  out = out.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/gi, (all, open, body, close) => { kept.push(open + stripCss(body) + close); return "\u0002" + (kept.length - 1) + "\u0003"; });
  out = out.replace(/<!--[\s\S]*?-->/g, "");
  return out.replace(/\u0002(\d+)\u0003/g, (all, n) => kept[Number(n)]).replace(/\n{3,}/g, "\n\n");
}

function staged(rel, srcPath) {
  if (/\.js$/i.test(rel)) return stripJs(fs.readFileSync(srcPath, "utf8"), rel);
  if (/\.css$/i.test(rel)) return stripCss(fs.readFileSync(srcPath, "utf8"));
  if (/\.html$/i.test(rel)) return stripHtml(fs.readFileSync(srcPath, "utf8"), rel);
  if (/\.svg$/i.test(rel)) return fs.readFileSync(srcPath, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  return null; /* copied as bytes */
}

fs.rmSync(STAGE, { recursive: true, force: true });
const files = closure();
const list = [];
let stripped = 0;
function put(rel, srcPath) {
  const dest = path.join(STAGE, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const text = staged(rel, srcPath);
  if (text === null) fs.copyFileSync(srcPath, dest); else { fs.writeFileSync(dest, text); stripped++; }
  list.push({ as: rel, path: dest });
}
try {
  for (const rel of files) put(rel, path.join(SITE, rel));
  const built = path.join(STAGE, "..", "stage-links.js");
  const run = spawnSync("python3", [path.join(ROOT, "tools", "site_links.py"), "--out", built], { encoding: "utf8" });
  if (run.status !== 0) throw new Error("site_links.py failed: " + run.stderr);
  put("data/links.js", built);
  fs.rmSync(built, { force: true });
} catch (e) { console.error("stage-publish: " + e.message); process.exit(1); }

list.sort((a, b) => a.as.localeCompare(b.as));
fs.writeFileSync(path.join(STAGE, "..", "stage-files.json"), JSON.stringify(list, null, 1));
const bytes = list.reduce((n, f) => n + fs.statSync(f.path).size, 0);
console.log("stage-publish: " + list.length + " files, " + (bytes / 1e6).toFixed(1) + " MB, " + stripped + " text files stripped of comments -> " + STAGE);
