// Runs after `next build`.
// 1. Pins Next's inline bootstrap scripts into the Content-Security-Policy by SHA-256 hash, so only
//    those exact scripts can run inline (anything injected later is blocked).
// 2. Fails if any page has inline styles, style attributes, event-handler attributes or unsafe links.
// 3. Checks the page-weight budget and lists content placeholders (TODO) still left to fill in.
// 4. Fails if any hotel name from src/content/stays-data.ts reaches a published file.
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from "node:fs";
import { join, extname, relative } from "node:path";

const OUT = "out";
const problems = [];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

if (!existsSync(OUT)) {
  console.error("verify-build: no out/ folder. Did `next build` run?");
  process.exit(1);
}

const files = walk(OUT);
const hashes = new Set();
for (const file of files.filter((f) => extname(f) === ".html")) {
  const html = readFileSync(file, "utf8");
  const rel = relative(OUT, file);
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    const isData = /type=["']application\/(ld\+)?json["']/i.test(attrs);
    if (!/\bsrc=/i.test(attrs) && !isData && m[2].length) {
      hashes.add(`'sha256-${createHash("sha256").update(m[2], "utf8").digest("base64")}'`);
    }
  }
  if (/<style\b/i.test(html)) problems.push(`${rel}: inline <style> (blocked by style-src 'self')`);
  if (/\sstyle=["']/i.test(html)) problems.push(`${rel}: style="" attribute (blocked by style-src 'self')`);
  if (/\son[a-z]+=["']/i.test(html)) problems.push(`${rel}: inline event handler attribute`);
  for (const m of html.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)) {
    if (!/rel=["'][^"']*noopener/i.test(m[0])) problems.push(`${rel}: target=_blank link without rel="noopener"`);
  }
}

const headersPath = join(OUT, "_headers");
if (!existsSync(headersPath)) {
  problems.push("out/_headers is missing (security headers won't be applied)");
} else {
  const headers = readFileSync(headersPath, "utf8");
  if (!headers.includes("script-src 'self';")) problems.push("_headers: expected \"script-src 'self';\" in the template");
  const pinned = headers.replace("script-src 'self';", `script-src 'self' ${[...hashes].sort().join(" ")};`);
  const cspLine = pinned.split("\n").find((l) => l.includes("Content-Security-Policy")) ?? "";
  if (cspLine.length > 1900) problems.push(`_headers: CSP line is ${cspLine.length} chars (Cloudflare limit is 2000)`);
  writeFileSync(headersPath, pinned);
}
if (files.some((f) => f.endsWith(".map"))) problems.push("source maps found in out/ (don't publish source)");

// Hotel names stay private (the site shows room types only). Fail if any reaches a published file.
// Checks the full name, the name without "Hotel"/"VTR", and its distinctive words, so
// "Mahavana Resort, by The Maurya" is caught as "mahavana" or "maurya" too.
const commonWords = new Set(["valmiki", "resort", "hotel", "jungle", "house", "guest", "palace", "royal", "holiday", "home"]);
function hotelKeys(name) {
  const lower = name.toLowerCase();
  const words = lower.split(/[^a-z]+/).filter((w) => w.length >= 5 && !commonWords.has(w));
  return [lower, lower.replace(/^(hotel|vtr)\s+/, ""), ...words];
}
const staysSource = readFileSync("src/content/stays-data.ts", "utf8");
const hotelNames = [...staysSource.matchAll(/^ {4}name: "([^"]+)",$/gm)].map((m) => m[1]);
if (hotelNames.length === 0) problems.push("verify-build: found no hotel names in src/content/stays-data.ts to check for");
const textFiles = files.filter((f) => [".html", ".js", ".json", ".txt", ".xml", ".webmanifest"].includes(extname(f)));
for (const file of textFiles) {
  const text = readFileSync(file, "utf8").toLowerCase();
  for (const name of hotelNames) {
    if (hotelKeys(name).some((key) => text.includes(key))) problems.push(`${relative(OUT, file)}: mentions the hotel "${name}"`);
  }
}

// Page weight for the home page as transferred: gzipped HTML, JS and CSS, plus the fonts it preloads.
const index = readFileSync(join(OUT, "index.html"), "utf8");
const assets = new Set([...index.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)].map((m) => m[1]));
for (const m of index.matchAll(/"(static\/chunks\/[^"]+\.(?:js|css))"/g)) assets.add(`/_next/${m[1]}`);
let bytes = gzipSync(index).length;
for (const a of assets) {
  const p = join(OUT, a);
  if (!existsSync(p)) continue;
  bytes += a.endsWith(".woff2") ? statSync(p).size : gzipSync(readFileSync(p)).length;
}
const kb = (bytes / 1024).toFixed(0);

const todos = readFileSync("src/content/site.ts", "utf8")
  .split("\n")
  .map((line, i) => ({ line, n: i + 1 }))
  .filter(({ line }) => line.includes("TODO") && !line.trim().startsWith("*"));

if (problems.length) {
  console.error("\nverify-build: FAILED\n" + problems.map((p) => `  - ${p}`).join("\n"));
  process.exit(1);
}
console.log(`\nverify-build: OK. ${hashes.size} inline bootstrap script(s) pinned by hash in out/_headers; no inline styles or handlers. Home page transfer size ≈ ${kb} KB gzipped (budget 1024 KB).`);
if (bytes > 1024 * 1024) {
  console.error("verify-build: home page is over the 1 MB budget.");
  process.exit(1);
}
if (todos.length) {
  console.log(`\n${todos.length} content placeholders still to fill in src/content/site.ts before launch:`);
  for (const t of todos) console.log(`  line ${t.n}: ${t.line.trim().slice(0, 110)}`);
}
