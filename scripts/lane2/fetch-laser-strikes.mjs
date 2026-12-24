// FAA laser incident reports: one spreadsheet of individual reports per year.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { today, writeDataModule } from "./lib.mjs";

const SITE = "https://www.faa.gov";
const laws = (name) => `${SITE}/about/initiatives/lasers/laws/${name}`;
const FILES = [
  ...Array.from({ length: 15 }, (_, i) => ({ year: 2010 + i, url: laws(`Laser-Report-${2010 + i}-FOIA-FINAL.xlsx`), sheet: null })),
  { year: 2025, url: `${SITE}/sites/faa.gov/files/Laser-Report-2025_0.xlsx`, sheet: /^All Incidents/ },
  { year: 2026, url: laws("Laser_Report_2026_FOIA.xlsx"), sheet: /^All FOIA/ },
];

async function download(url) {
  const res = await fetch(url, { headers: { "User-Agent": "data-research-script/1.0" }, signal: AbortSignal.timeout(120_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

/** Rows of one sheet as objects keyed by column letter. */
function rows(file, sheetName) {
  const part = (name) => execFileSync("unzip", ["-p", file, name], { encoding: "utf8", maxBuffer: 1 << 28 });
  const names = [...part("xl/workbook.xml").matchAll(/<sheet name="([^"]+)"/g)].map((m) => m[1].trim());
  const index = sheetName ? names.findIndex((n) => sheetName.test(n)) : 0;
  if (index < 0) throw new Error(`no sheet ${sheetName} among ${names}`);
  const strings = [...part("xl/sharedStrings.xml").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => m[1].replace(/<[^>]+>/g, ""));
  return [...part(`xl/worksheets/sheet${index + 1}.xml`).matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map((row) => {
    const cells = {};
    for (const [, attrs, body = ""] of row[1].matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const column = /r="([A-Z]+)/.exec(attrs)[1];
      const value = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1] ?? body.replace(/<[^>]+>/g, "");
      cells[column] = (attrs.includes('t="s"') ? strings[Number(value)] : value).trim();
    }
    return cells;
  });
}

const dir = mkdtempSync(join(tmpdir(), "laser-"));
const YEARS = [];
const states = new Map();
const part = () => ({ reports: 0, green: 0, blue: 0, unknown: 0 });
const GAP_2025 = { janAug: part(), sepDec: part() };
try {
  for (const { year, url, sheet } of FILES) {
    const file = join(dir, `${year}.xlsx`);
    writeFileSync(file, await download(url));
    const all = rows(file, sheet).slice(1).filter((r) => r.A);
    // Column A is the incident date as a spreadsheet day number. A few rows hold something else.
    const dated = all.filter((r) => /^\d{5}(\.\d+)?$/.test(r.A));
    if (all.length - dated.length > 5) throw new Error(`${all.length - dated.length} unreadable dates in ${year}`);
    const months = Array(12).fill(0);
    const colors = { green: 0, blue: 0, unknown: 0, other: 0 };
    const altitude = { low: 0, mid: 0, high: 0, noAltitude: 0 };
    let injuryYes = 0;
    let injuryUnstated = 0;
    for (const r of dated) {
      const date = new Date(Date.UTC(1899, 11, 30) + Math.floor(Number(r.A)) * 86_400_000);
      if (date.getUTCFullYear() !== year) throw new Error(`row from ${date.getUTCFullYear()} in the ${year} file`);
      months[date.getUTCMonth()] += 1;
      const color = (r.F ?? "").toLowerCase();
      const bucket = color === "green" ? "green" : color === "blue" ? "blue" : !color || /^unk/.test(color) ? "unknown" : "other";
      colors[bucket] += 1;
      if (year === 2025) {
        const gap = date.getUTCMonth() < 8 ? GAP_2025.janAug : GAP_2025.sepDec;
        gap.reports += 1;
        if (bucket !== "other") gap[bucket] += 1;
      }
      // Altitude is in feet, or a flight level (hundreds of feet) written like FL200.
      const level = /^FL?\s*(\d+)$/i.exec(r.D ?? "");
      const feet = /^\d+$/.test(r.D ?? "") ? Number(r.D) : level ? Number(level[1]) * 100 : null;
      altitude[feet === null ? "noAltitude" : feet <= 3000 ? "low" : feet <= 10000 ? "mid" : "high"] += 1;
      const injury = (r.G ?? "").toLowerCase();
      if (injury.startsWith("yes")) injuryYes += 1;
      else if (!injury.startsWith("no")) injuryUnstated += 1;
      if (year === 2025) {
        const state = (r.I ?? "").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
        states.set(state, (states.get(state) ?? 0) + 1);
      }
    }
    const row = { year, reports: dated.length, months, ...colors, ...altitude, injuryYes, injuryUnstated };
    // Both breakdowns must cover every report once; this catches one overwriting the other.
    if (row.green + row.blue + row.unknown + row.other !== row.reports) throw new Error(`colors do not add up in ${year}`);
    if (row.low + row.mid + row.high + row.noAltitude !== row.reports) throw new Error(`altitudes do not add up in ${year}`);
    YEARS.push(row);
    console.log(year, dated.length, all.length - dated.length, injuryYes);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}

const STATES_2025 = [...states].filter(([s]) => s && !/^Unk/.test(s)).map(([state, reports]) => ({ state, reports })).sort((a, b) => b.reports - a.reports).slice(0, 15);

writeDataModule("src/data/lane2/laser-strikes.data.ts", {
  script: "scripts/lane2/fetch-laser-strikes.mjs",
  types: `/** Reports in one calendar year; 2026 runs January to November. Altitude bands are in feet: low to 3,000, mid to 10,000, high above. */
export type LaserYear = { year: number; reports: number; months: number[]; green: number; blue: number; unknown: number; other: number; low: number; mid: number; high: number; noAltitude: number; injuryYes: number; injuryUnstated: number };`,
  exports: {
    RETRIEVED: { value: today() },
    YEARS: { type: "LaserYear[]", value: YEARS },
    GAP_2025: { value: GAP_2025 },
    STATES_2025: { type: "{ state: string; reports: number }[]", value: STATES_2025 },
  },
});
