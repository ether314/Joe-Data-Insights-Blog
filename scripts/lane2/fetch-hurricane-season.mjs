// NOAA NHC HURDAT2 Atlantic best-track file: when each storm since 1966 reached each strength.
import { fetchText, today, writeDataModule } from "./lib.mjs";

const URL = "https://www.nhc.noaa.gov/data/hurdat/hurdat2-1851-2025-092326.txt";
const FIRST = 1966; // start of regular satellite coverage

const storms = [];
let current = null;
for (const line of (await fetchText(URL)).split(/\r?\n/)) {
  const p = line.split(",").map((v) => v.trim());
  if (p[0]?.startsWith("AL")) {
    current = { year: Number(p[0].slice(4)), name: p[1], named: null, hurricane: null, major: null, peak: 0, namedAt: null, gapHours: null };
    storms.push(current);
  } else if (p.length > 6 && current) {
    const [date, time, , status] = p;
    const wind = Number(p[6]);
    if (!["TS", "HU", "SS"].includes(status)) continue;
    const day = `${date.slice(4, 6)}-${date.slice(6, 8)}`;
    // UTC hours since 1970, for elapsed time between strengths.
    const at = Date.UTC(Number(date.slice(0, 4)), Number(date.slice(4, 6)) - 1, Number(date.slice(6, 8)), Number(time.slice(0, 2)), Number(time.slice(2, 4))) / 3_600_000;
    if (wind >= 34) {
      current.named ??= day;
      current.namedAt ??= at;
    }
    if (status === "HU" && wind >= 64) current.hurricane ??= day;
    if (status === "HU" && wind >= 96) {
      current.major ??= day;
      current.gapHours ??= at - current.namedAt;
    }
    current.peak = Math.max(current.peak, wind);
  }
}
const STORMS = storms.filter((s) => s.year >= FIRST && s.named).map(({ namedAt, ...s }) => s);
const LAST = Math.max(...STORMS.map((s) => s.year));
if (LAST < 2025) throw new Error("file ends early");

writeDataModule("src/data/lane2/hurricane-season.data.ts", {
  script: "scripts/lane2/fetch-hurricane-season.mjs",
  types: `export type Storm = { year: number; name: string; named: string; hurricane: string | null; major: string | null; peak: number; gapHours: number | null };`,
  exports: {
    RETRIEVED: { value: today() },
    FIRST_YEAR: { value: FIRST },
    LAST_YEAR: { value: LAST },
    STORMS: { type: "Storm[]", value: STORMS },
  },
});
