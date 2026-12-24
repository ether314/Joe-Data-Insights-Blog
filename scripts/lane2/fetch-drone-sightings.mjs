// Drone (UAS) sighting reports published by the FAA in quarterly spreadsheets.
// Needs the `unzip` command.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fetchText, today, writeDataModule } from "./lib.mjs";

const SITE = "https://www.faa.gov";
const PAGE = `${SITE}/uas/resources/public_records/uas_sightings_report`;
const OLD = "/sites/faa.gov/files/uas/resources/public_records/uas_sightings_report";
const NEW = "/uas/resources/public_records/uas_sightings_report";
// The first three fiscal 2023 files sit at addresses without a file extension.
const FILES = [
  ...[1, 2, 3, 4].map((q) => `${OLD}/FY2020_Q${q}_UAS_Sightings.xlsx`),
  ...[1, 2, 3, 4].map((q) => `${OLD}/FY2021_Q${q}_UAS_Sightings.xlsx`),
  `${OLD}/FY2022_Q1_UAS_Sightings.xlsx`,
  "/sites/faa.gov/files/2022-08/Reported-UAS-Sigihtings-January-March-2022_0.xlsx",
  "/sites/faa.gov/files/2022-08/Reported-UAS-Sightings-April-June-2022.xlsx",
  "/sites/faa.gov/files/Reported-UAS-Sightings-July-Sept-2022.xlsx",
  ...[1, 2, 3].map((q) => `/uas/sightings-reports/fy23-q${q}`),
  `${NEW}/fy23_q4.xlsx`,
  ...[1, 2, 3, 4].map((q) => `${NEW}/fy24_q${q}.xlsx`),
  ...[1, 2, 3, 4].map((q) => `${NEW}/fy25_q${q}.xlsx`),
  ...[1, 2, 3, 4].map((q) => `${NEW}/FY26_Q${q}_UAS_Sightings.xlsx`),
];
const COMPLETE = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
const need = (ok, what) => {
  if (!ok) throw new Error(what);
};
const dir = mkdtempSync(join(tmpdir(), "uas-"));
const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&amp;/g, "&");
const squash = (s) => s.replace(/_x000D_/gi, " ").replace(/\s+/g, " ").trim().toUpperCase();

async function sheet(path) {
  const res = await fetch(SITE + path, { headers: { "User-Agent": "data-research-script/1.0" } });
  if (!res.ok) throw new Error(`${path} ${res.status}`);
  const file = join(dir, path.split("/").pop());
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  const part = (name) => execFileSync("unzip", ["-p", file, name], { maxBuffer: 1 << 28 }).toString();
  const shared = [...part("xl/sharedStrings.xml").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => decode([...m[1].matchAll(/<t(?: [^>]*)?>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join("")));
  return [...part("xl/worksheets/sheet1.xml").matchAll(/<row [^>]*?>([\s\S]*?)<\/row>/g)].slice(1).map((row) => {
    const cells = {};
    for (const c of row[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const v = c[3]?.match(/<v>([\s\S]*?)<\/v>/)?.[1];
      if (v !== undefined) cells[c[1]] = /t="s"/.test(c[2]) ? shared[Number(v)] : v;
    }
    return cells;
  });
}

// Dates are stored as spreadsheet day numbers in some files and as text in others.
function isoDate(value) {
  const text = String(value).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (text) return `${text[3]}-${text[1].padStart(2, "0")}-${text[2].padStart(2, "0")}`;
  const serial = Number(value);
  need(Number.isFinite(serial) && serial > 43000 && serial < 47000, `bad date ${value}`);
  return new Date(Date.UTC(1899, 11, 30) + Math.floor(serial) * 86400000).toISOString().slice(0, 10);
}

const rows = [];
for (const path of FILES) {
  for (const cells of await sheet(path)) {
    if (!cells.A && !cells.D) continue;
    need(cells.A && cells.D, `half-empty row in ${path}`);
    const text = squash(cells.D);
    rows.push({ date: isoDate(cells.A), state: squash(cells.B ?? ""), city: squash(cells.C ?? ""), text, clock: text.match(/\/[^/]{0,30}?\b([012]\d[0-5]\d)\s*([ECMPAH])\b/) });
  }
}
need(rows.length > 11000, `only ${rows.length} rows`);

// Drop word-for-word repeats, and follow-up entries whose first report is also listed.
const key = (r, date = r.date) => `${date}|${r.city}|${r.clock?.[1]}${r.clock?.[2]}`;
const dayBefore = (iso) => new Date(Date.parse(iso) - 86400000).toISOString().slice(0, 10);
const isUpdate = (r) => /^\W*\(?(CLOSE|FOLLOW|CORRECT|UPDATE|AMEND)/.test(r.text);
const originals = new Set(rows.filter((r) => !isUpdate(r) && r.clock).map((r) => key(r)));
const seen = new Set();
let repeats = 0;
let followUps = 0;
const reports = rows.filter((r) => {
  if (seen.has(`${r.date}|${r.text}`)) return !++repeats;
  seen.add(`${r.date}|${r.text}`);
  if (isUpdate(r) && r.clock && (originals.has(key(r)) || originals.has(key(r, dayBefore(r.date))))) return !++followUps;
  return true;
});

const tally = (list, of) => list.reduce((m, r) => m.set(of(r), (m.get(of(r)) ?? 0) + 1), new Map());
const fiscalYear = (iso) => Number(iso.slice(0, 4)) + (Number(iso.slice(5, 7)) >= 10 ? 1 : 0);
const MONTHS = [...tally(reports, (r) => r.date.slice(0, 7))].sort().map(([month, count]) => ({ month, count }));
need(MONTHS.length === 84, `${MONTHS.length} months`);
const byYear = tally(reports, (r) => fiscalYear(r.date));
const YEARS = COMPLETE.map((year) => ({ year, count: byYear.get(year) }));
need(YEARS.every((y) => y.count > 1500), "a fiscal year is short");

const inStates = reports.filter((r) => fiscalYear(r.date) >= 2025);
const stateYears = [2025, 2026].map((y) => tally(inStates.filter((r) => fiscalYear(r.date) === y), (r) => r.state));
const title = (s) => s.toLowerCase().replace(/(^|[ -])\w/g, (c) => c.toUpperCase()).replace(/\bOf\b/g, "of");
const STATES = [...stateYears[1]].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([name, count]) => ({ state: title(name), fy2026: count, fy2025: stateYears[0].get(name) ?? 0 }));
const cities = tally(reports.filter((r) => fiscalYear(r.date) === 2026), (r) => `${r.city}|${r.state}`);
// The ten busiest, plus any city tied with the tenth.
const ranked = [...cities].sort((a, b) => b[1] - a[1]);
const CITIES = ranked.filter(([, count]) => count >= ranked[9][1]).map(([k, count]) => ({ city: title(k.split("|")[0]), state: title(k.split("|")[1]), count }));

const timed = reports.filter((r) => r.clock && Number(r.clock[1].slice(0, 2)) < 24);
const hours = tally(timed, (r) => Number(r.clock[1].slice(0, 2)));
const HOURS = Array.from({ length: 24 }, (_, hour) => ({ hour, count: hours.get(hour) ?? 0 }));

// Altitude of the reporting aircraft: "WHILE ... AT 3,000 FEET" or "WHILE ... AT FL230".
const feet = reports.flatMap((r) => {
  const m = r.text.match(/\bWHILE\b[^.]{0,80}?\b(?:AT\s+(\d{1,3}(?:,\d{3})+|\d{2,5})\s*(?:FEET|FT)\b|(?:AT\s+)?(?:FL\s?|FLIGHT LEVEL\s+)(\d{3})\b)/);
  const v = !m ? NaN : m[1] ? Number(m[1].replace(/,/g, "")) : Number(m[2]) * 100;
  return v > 0 && v <= 60000 ? [v] : [];
}).sort((a, b) => a - b);
const BANDS = [["Up to 400 ft", 0, 400], ["401–1,000 ft", 401, 1000], ["1,001–3,000 ft", 1001, 3000], ["3,001–5,000 ft", 3001, 5000], ["5,001–10,000 ft", 5001, 10000], ["Over 10,000 ft", 10001, Infinity]];
const ALTITUDE = { stated: feet.length, median: feet[Math.floor(feet.length / 2)], above400: feet.filter((v) => v > 400).length, bands: BANDS.map(([band, lo, hi]) => ({ band, count: feet.filter((v) => v >= lo && v <= hi).length })) };
need(ALTITUDE.bands.reduce((s, b) => s + b.count, 0) === feet.length, "altitude bands do not add up");

// What each report says about evasive action.
const UNKNOWN = /EVASIVE[^./]{0,40}\b(NOT REPORTED|NOT KNOWN|UNKNOWN|UNK)\b|\b(UNKNOWN|UNK|NOT KNOWN|NOT REPORTED|NOT ADVISED)\b[^./]{0,30}EVASIVE/;
const NONE = /\b(NO|NOT|NONE|N O)\b[^./]{0,30}EVASIVE|EVASIVE (ACTION |MANEUVERS? )?(WAS |WERE )?NOT (TAKEN|NECESSARY|REQUIRED)|DID NOT[^./]{0,30}EVASIVE|WITHOUT[^./]{0,10}EVASIVE/;
const MOVE = /EVASIVE|(TURN(ED|ING)?|CLIMB(ED|ING)?|DESCEND(ED|ING)?|DEVIAT\w+|MANEUVER\w*|BANK(ED|ING)|SWERV\w+|VEER\w*|EVADED)\b[^./]{0,50}\b(TO )?AVOID|AVOIDANCE (MANEUVER|ACTION)|\bTO AVOID (THE |A )?(UAS|DRONE|COLLISION|OBJECT)/;
const action = tally(reports, (r) => (UNKNOWN.test(r.text) ? "unstated" : NONE.test(r.text) ? "none" : MOVE.test(r.text) ? "moved" : "unstated"));
const EVASIVE = { none: action.get("none"), moved: action.get("moved"), unstated: action.get("unstated") };
need(EVASIVE.none + EVASIVE.moved + EVASIVE.unstated === reports.length, "evasive tally");

const rule = (await fetchText(`${SITE}/uas/recreational_flyers`)).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
need(rule.includes("Fly at or below 400 feet in Class G") && rule.includes("only with prior FAA authorization"), "altitude rule wording changed");
const page = (await fetchText(PAGE)).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
need(page.includes("more than 100 such reports near airports each month"), "FAA page wording changed");

writeDataModule("src/data/lane2/drone-sightings.data.ts", {
  script: "scripts/lane2/fetch-drone-sightings.mjs",
  exports: {
    TOTAL: { value: { rows: rows.length, reports: reports.length, repeats, followUps, timed: timed.length, first: MONTHS[0].month, last: MONTHS.at(-1).month } },
    MONTHS: { value: MONTHS },
    YEARS: { value: YEARS },
    STATES: { value: STATES },
    CITIES: { value: CITIES },
    HOURS: { value: HOURS },
    ALTITUDE: { value: ALTITUDE },
    EVASIVE: { value: EVASIVE },
    RETRIEVED: { value: today() },
  },
});
console.log({ rows: rows.length, reports: reports.length, repeats, followUps, YEARS, EVASIVE, ALTITUDE, timed: timed.length });
console.log(STATES.slice(0, 5), CITIES, HOURS.map((h) => h.count).join(" "));
