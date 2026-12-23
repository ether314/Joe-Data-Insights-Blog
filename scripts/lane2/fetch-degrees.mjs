// Bachelor's degrees by field: NCES Digest table 322.10 (long view) and IPEDS completions files (recent years).
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fetchText, today, writeDataModule } from "./lib.mjs";

const DIGEST = "https://nces.ed.gov/programs/digest/d23/tables/dt23_322.10.asp";
// Yearly computing degrees, so that swings between the sampled years above are not hidden.
const COMPUTING = "https://nces.ed.gov/programs/digest/d23/tables/dt23_325.35.asp";
const ipeds = (name) => `https://nces.ed.gov/ipeds/datacenter/data/${name}.zip`;
const FIRST = 2012; // the year a school year ends: 2012 means 2011-12
const LAST = 2024;
const FIELDS = [
  { key: "business", label: "Business", cip: ["52", "12"] },
  { key: "health", label: "Health professions", cip: ["51"] },
  { key: "social", label: "Social sciences and history", cip: ["45", "54"] },
  { key: "biology", label: "Biology and biomedical", cip: ["26"] },
  { key: "psychology", label: "Psychology", cip: ["42"] },
  { key: "engineering", label: "Engineering", cip: ["14"] },
  { key: "computing", label: "Computer and information sciences", cip: ["11"] },
  { key: "communication", label: "Communication and journalism", cip: ["09"] },
  { key: "arts", label: "Visual and performing arts", cip: ["50"] },
  { key: "education", label: "Education", cip: ["13"] },
  { key: "english", label: "English", cip: ["23"] },
  { key: "languages", label: "Foreign languages", cip: ["16"] },
  { key: "math", label: "Mathematics and statistics", cip: ["27"] },
];

async function download(url) {
  const res = await fetch(url, { headers: { "User-Agent": "data-research-script/1.0" }, signal: AbortSignal.timeout(300_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

/** Minimal CSV reader for quoted fields. */
function csv(text) {
  return text.replace(/^\uFEFF|^\xEF\xBB\xBF/, "").split(/\r?\n/).filter(Boolean).map((line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].slice(0, -1).map((m) => m[1].replace(/^"|"$/g, "").trim()));
}

const dir = mkdtempSync(join(tmpdir(), "ipeds-"));
async function table(name) {
  const file = join(dir, `${name}.zip`);
  writeFileSync(file, await download(ipeds(name)));
  const entries = execFileSync("unzip", ["-Z1", file], { encoding: "utf8" }).split("\n").filter((n) => /\.csv$/i.test(n));
  // A file ending _rv holds revised figures and replaces the first release.
  const entry = entries.find((n) => /_rv\.csv$/i.test(n)) ?? entries[0];
  const rows = csv(execFileSync("unzip", ["-p", file, entry], { encoding: "latin1", maxBuffer: 1 << 29 }));
  const head = rows[0].map((h) => h.toUpperCase());
  return { rows: rows.slice(1), at: (column) => head.indexOf(column) };
}

const RECENT = [];
try {
  for (let year = FIRST; year <= LAST; year++) {
    const directory = await table(`HD${year}`);
    // State codes above 56 are territories, which the Digest table leaves out.
    const states = new Set(directory.rows.filter((r) => Number(r[directory.at("FIPS")]) >= 1 && Number(r[directory.at("FIPS")]) <= 56).map((r) => r[directory.at("UNITID")]));
    const done = await table(`C${year}_A`);
    const [unit, cip, major, level, total] = ["UNITID", "CIPCODE", "MAJORNUM", "AWLEVEL", "CTOTALT"].map(done.at);
    const sums = Object.fromEntries(FIELDS.map((f) => [f.key, 0]));
    let all = 0;
    for (const r of done.rows) {
      // First majors only; award level 5 is the bachelor's degree.
      if (Number(r[major]) !== 1 || Number(r[level]) !== 5 || !states.has(r[unit])) continue;
      if (r[cip] === "99") {
        all += Number(r[total]);
        continue;
      }
      const field = FIELDS.find((f) => f.cip.some((c) => r[cip].startsWith(c.includes(".") ? c : `${c}.`)));
      if (field) sums[field.key] += Number(r[total]);
    }
    RECENT.push({ year, total: all, ...sums });
    console.log(year, all, sums.computing, sums.english);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}

const html = await fetchText(DIGEST);
const cells = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((row) =>
  [...row[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => c[1].replace(/<sup>[\s\S]*?<\/sup>/g, "").replace(/<[^>]+>/g, "").replace(/&#?\w+;/g, " ").replace(/\s+/g, " ").trim()),
);
const header = cells.find((r) => r[0] === "Field of study");
const column = (label) => header.findIndex((h) => h.replace(/\D/g, "").startsWith(label.replace(/\D/g, "")));
const digestRow = (name) => {
  const row = cells.find((r) => r[0].replace(/\d+$/, "").trim().toLowerCase().startsWith(name.toLowerCase()));
  if (!row) throw new Error(`no Digest row ${name}`);
  return row;
};
const DIGEST_NAMES = { total: "Total", business: "Business", health: "Health professions", social: "Social sciences and history", biology: "Biological and biomedical", psychology: "Psychology", engineering: "Engineering", computing: "Computer and information", communication: "Communication, journalism", arts: "Visual and performing", education: "Education", english: "English language", languages: "Foreign languages", math: "Mathematics and statistics" };
const read = (yearLabel) => Object.fromEntries(Object.entries(DIGEST_NAMES).map(([key, name]) => [key, Number(digestRow(name)[column(yearLabel)].replace(/,/g, ""))]));
const LONG = ["1970-71", "1975-76", "1980-81", "1985-86", "1990-91", "1995-96", "2000-01", "2005-06"].map((label) => ({ year: Number(label.slice(0, 4)) + 1, ...read(label) }));

const computingRows = [...(await fetchText(COMPUTING)).matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((row) =>
  [...row[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => c[1].replace(/<sup>[\s\S]*?<\/sup>/g, "").replace(/<[^>]+>/g, "").replace(/&#?\w+;/g, " ").trim()),
);
const COMPUTING_YEARS = computingRows
  .filter((r) => /^\d{4}\D+(\d{2}|\d{4})$/.test(r[0] ?? ""))
  .map((r) => ({ year: Number(r[0].slice(0, 4)) + 1, degrees: Number(r[1].replace(/,/g, "")) }))
  .filter((r) => r.year >= 1971 && r.year < FIRST);
if (COMPUTING_YEARS.length !== FIRST - 1971) throw new Error(`expected ${FIRST - 1971} computing years, read ${COMPUTING_YEARS.length}`);

// Compare the two sources where they overlap.
const CHECK = ["2012-13", "2016-17", "2021-22"].map((label) => {
  const year = Number(label.slice(0, 4)) + 1;
  const digest = read(label);
  const own = RECENT.find((r) => r.year === year);
  return { year, worst: Math.max(...Object.keys(DIGEST_NAMES).map((k) => Math.abs(own[k] / digest[k] - 1))) };
});
console.log("largest difference from Digest", CHECK);

writeDataModule("src/data/lane2/degrees.data.ts", {
  script: "scripts/lane2/fetch-degrees.mjs",
  types: `/** Bachelor's degrees (first major). year is the calendar year in which the school year ended. */
export type DegreeYear = { year: number; total: number; ${FIELDS.map((f) => `${f.key}: number`).join("; ")} };`,
  exports: {
    RETRIEVED: { value: today() },
    FIELDS: { type: "{ key: Exclude<keyof DegreeYear, \"year\" | \"total\">; label: string }[]", value: FIELDS.map(({ key, label }) => ({ key, label })) },
    LONG: { type: "DegreeYear[]", value: LONG },
    RECENT: { type: "DegreeYear[]", value: RECENT },
    COMPUTING_YEARS: { type: "{ year: number; degrees: number }[]", value: COMPUTING_YEARS },
    CHECK: { type: "{ year: number; worst: number }[]", value: CHECK },
  },
});
