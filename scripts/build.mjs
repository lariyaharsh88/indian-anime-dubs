// Builds data/dubs.csv, data/dubs.json and data/meta.json from AniLumi's source files (data/hindi-dubs.json and
// data/regional-dubs.json in github.com/lariyaharsh88/anilumi). Usage: node scripts/build.mjs [hindi.json regional.json]
// Without arguments it downloads the current files from the AniLumi repo.
import { readFileSync, writeFileSync } from "node:fs";

const RAW = "https://raw.githubusercontent.com/lariyaharsh88/anilumi/main/data";
const load = async (arg, name) => (arg ? JSON.parse(readFileSync(arg, "utf8")) : (await fetch(`${RAW}/${name}`)).json());
const [hindi, regional] = await Promise.all([load(process.argv[2], "hindi-dubs.json"), load(process.argv[3], "regional-dubs.json")]);

const LANG = { hi: "Hindi", ta: "Tamil", te: "Telugu" };
const row = (s, t, lang, x, checked) => ({
  anime_slug: s,
  title: t,
  language: LANG[lang],
  status: x.status === "available" ? "official_dub" : "none_found",
  confidence: x.confidence ?? "",
  platforms: (x.platforms ?? []).map((p) => (p.scope ? `${p.name} (${p.scope})` : p.name)).join("; "),
  platform_urls: (x.platforms ?? []).map((p) => p.url).filter(Boolean).join(" "),
  sources: [...new Set(x.sources ?? [])].join(" "),
  checked: x.checked ?? checked ?? "",
  anilumi_page: `https://anilumi.in/anime/${s}`,
});

const rows = [
  // Low-confidence "none found" entries are AniLumi's own open questions, not answers: left out.
  ...hindi.entries.filter((e) => e.status === "available" || e.confidence !== "low").map((e) => row(e.s, e.t, "hi", e, hindi.checked)),
  ...regional.entries.flatMap((e) => ["ta", "te"].flatMap((l) => (e[l] && e[l].status === "available" ? [row(e.s, e.t, l, e[l], e.checked ?? regional.checked)] : []))),
].sort((a, b) => a.title.localeCompare(b.title) || a.language.localeCompare(b.language));

const cols = Object.keys(rows[0]);
const cell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
writeFileSync("data/dubs.csv", [cols.join(","), ...rows.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\n") + "\n");
writeFileSync("data/dubs.json", JSON.stringify(rows, null, 1) + "\n");
const count = (lang, status) => rows.filter((r) => r.language === lang && r.status === status).length;
writeFileSync("data/meta.json", JSON.stringify({
  source: "AniLumi (https://anilumi.in/hindi-dub)",
  licence: "CC BY 4.0",
  hindi_checked: hindi.checked, hindi_last_scan: hindi.lastScan ?? null, regional_checked: regional.checked,
  rows: rows.length,
  hindi: { official_dub: count("Hindi", "official_dub"), none_found: count("Hindi", "none_found") },
  tamil: { official_dub: count("Tamil", "official_dub") },
  telugu: { official_dub: count("Telugu", "official_dub") },
}, null, 1) + "\n");
console.log(`${rows.length} rows written`);
