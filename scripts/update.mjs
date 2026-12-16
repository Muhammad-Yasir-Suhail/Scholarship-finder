// ScholarshipFinder updater. Node 18+ (uses built-in fetch). No dependencies.
// 1. Downloads the world university list (~10,000 universities) -> data/world-universities.js
// 2. Visits every scholarship's official page, checks it is live and extracts deadline text
// 3. Pulls the latest scholarship announcements from news feeds -> data/updates.js
// Run: node scripts/update.mjs   (or double-click update.bat). Schedule it daily/weekly.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA = path.join(ROOT, "data");
const UA = "Mozilla/5.0 (compatible; ScholarshipFinder-Updater/1.0)";
const WORLD_UNIS_URL = "https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json";
const FEEDS = [
  "https://www.scholars4dev.com/feed/",
  "https://opportunitydesk.org/category/fellowships-and-scholarships/feed/",
  "https://www.afterschoolafrica.com/feed/",
  "https://www.opportunitiesforafricans.com/category/scholarships/feed/",
];

function loadData() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  for (const f of ["countries.js", "scholarships-1.js", "scholarships-2.js", "universities.js"]) {
    vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8"), ctx, { filename: f });
  }
  return ctx.window;
}

async function get(url, ms = 20000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml,application/xml,*/*" }, redirect: "follow", signal: ctrl.signal });
    const text = await r.text();
    return { ok: r.ok, status: r.status, url: r.url, text };
  } catch (e) {
    return { ok: false, status: 0, error: String(e.name === "AbortError" ? "timeout" : e.message), text: "" };
  } finally { clearTimeout(t); }
}

async function pool(items, n, fn) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } }));
  return out;
}

const MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec";
const DATE_RE = new RegExp(`(\\b\\d{1,2}(st|nd|rd|th)?\\s+(${MONTHS})\\.?,?\\s+20\\d\\d|\\b(${MONTHS})\\.?\\s+\\d{1,2}(st|nd|rd|th)?,?\\s+20\\d\\d|\\b\\d{1,2}[./-]\\d{1,2}[./-]20\\d\\d|\\b20\\d\\d-\\d\\d-\\d\\d)`, "i");
const KEY_RE = /(deadline|closing date|applications? (close|open|period|window)|apply (by|before)|submission|call for applications)/i;

function textOf(html) {
  return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#8211;|&ndash;/g, "–").replace(/\s+/g, " ");
}

function extractDeadlines(html) {
  const txt = textOf(html);
  const found = [];
  let m; const re = new RegExp(KEY_RE.source, "gi");
  while ((m = re.exec(txt)) && found.length < 4) {
    const s = txt.slice(Math.max(0, m.index - 60), m.index + 200).trim();
    if (DATE_RE.test(s) && !found.some(f => f.slice(0, 50) === s.slice(0, 50))) found.push(s);
  }
  return found;
}

// Parse unambiguous dates ("8 December 2026", "December 8, 2026", "2026-12-08") and
// return the earliest one that is today or later (within 15 months), as YYYY-MM-DD.
const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
function nextDate(snippets) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const limit = new Date(today); limit.setMonth(limit.getMonth() + 15);
  const dates = [];
  const M = `(${MONTHS})`;
  for (const s of snippets) {
    for (const m of s.matchAll(new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+${M}\\.?,?\\s+(20\\d\\d)`, "gi"))) dates.push(new Date(+m[3], MON[m[2].slice(0, 3).toLowerCase()], +m[1]));
    for (const m of s.matchAll(new RegExp(`\\b${M}\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(20\\d\\d)`, "gi"))) dates.push(new Date(+m[3], MON[m[1].slice(0, 3).toLowerCase()], +m[2]));
    for (const m of s.matchAll(/\b(20\d\d)-(\d\d)-(\d\d)\b/g)) dates.push(new Date(+m[1], +m[2] - 1, +m[3]));
  }
  const ok = dates.filter(d => !isNaN(d) && d >= today && d <= limit).sort((a, b) => a - b);
  if (!ok.length) return undefined;
  const d = ok[0];
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function parseFeed(xml, source) {
  const items = [];
  for (const block of xml.split(/<item[\s>]/i).slice(1)) {
    const pick = tag => { const r = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i")); return r ? r[1].replace(/<!\[CDATA\[|\]\]>/g, "").trim() : ""; };
    const title = textOf(pick("title")).trim();
    const link = pick("link").trim();
    const date = pick("pubDate");
    if (title && /^https?:/.test(link)) items.push({ title, link, date: date ? new Date(date).toISOString() : null, source: new URL(source).hostname.replace(/^www\./, "") });
  }
  return items;
}

async function main() {
  const W = loadData();
  const started = new Date();
  console.log(`ScholarshipFinder update started ${started.toISOString()}`);

  // 1) World university list
  const wu = await get(WORLD_UNIS_URL, 60000);
  if (wu.ok) {
    try {
      const list = JSON.parse(wu.text);
      const seen = new Set(); const rows = [];
      for (const u of list) {
        const key = (u.name + u.alpha_two_code).toLowerCase();
        if (seen.has(key)) continue; seen.add(key);
        rows.push([u.name, u.alpha_two_code || "", (u.domains || [])[0] || "", (u.web_pages || [])[0] || ""]);
      }
      rows.sort((a, b) => a[0].localeCompare(b[0]));
      fs.writeFileSync(path.join(DATA, "world-universities.js"), `// Auto-generated ${started.toISOString()} from Hipo/university-domains-list. ${rows.length} universities.\nwindow.WORLD_UNIS=${JSON.stringify(rows)};\n`);
      console.log(`  world universities: ${rows.length}`);
    } catch (e) { console.log("  world universities: parse failed", e.message); }
  } else console.log("  world universities: download failed", wu.status, wu.error || "");

  // 2) Scholarship link + deadline checks
  const links = {};
  const all = W.SCHOLARSHIPS;
  await pool(all, 8, async s => {
    const r = await get(s.url);
    const dl = r.ok ? extractDeadlines(r.text) : [];
    links[s.id] = { ok: r.ok, status: r.status, finalUrl: r.url && r.url !== s.url ? r.url : undefined, checked: new Date().toISOString(), deadlines: dl, next: nextDate(dl), error: r.error };
    process.stdout.write(r.ok ? "." : "x");
  });
  console.log(`\n  scholarship pages checked: ${all.length}, reachable: ${Object.values(links).filter(l => l.ok).length}`);

  const uniLinks = {};
  await pool(W.UNIVERSITIES, 8, async u => {
    const r = await get(u.aid);
    uniLinks[u.id] = { ok: r.ok, status: r.status, checked: new Date().toISOString(), deadlines: r.ok ? extractDeadlines(r.text) : [] };
  });

  // 3) Latest announcements from feeds
  let feed = [];
  for (const f of FEEDS) {
    const r = await get(f);
    if (r.ok) { const items = parseFeed(r.text, f); feed.push(...items); console.log(`  feed ${f}: ${items.length}`); }
    else console.log(`  feed ${f}: failed (${r.status || r.error})`);
  }
  const seenT = new Set();
  feed = feed.filter(i => /scholar|fellow|grant|funded|award|bursar/i.test(i.title))
    .filter(i => { const k = i.title.toLowerCase().slice(0, 60); if (seenT.has(k)) return false; seenT.add(k); return true; })
    .sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 60);

  const out = { generatedAt: started.toISOString(), links, uniLinks, feed };
  fs.writeFileSync(path.join(DATA, "updates.js"), `// Auto-generated by scripts/update.mjs — do not edit by hand.\nwindow.UPDATES=${JSON.stringify(out)};\n`);
  console.log(`Done. ${feed.length} news items. Wrote data/updates.js`);
}

main().catch(e => { console.error(e); process.exit(1); });
