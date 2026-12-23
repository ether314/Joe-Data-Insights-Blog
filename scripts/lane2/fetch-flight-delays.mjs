/**
 * U.S. domestic flight punctuality by scheduled departure hour, calendar 2025.
 *
 * Source: Bureau of Transportation Statistics, Reporting Carrier On-Time Performance
 *   https://www.transtats.bts.gov/Tables.asp?QO_VQ=EFD
 *
 * "Late" means arriving 15 or more minutes after schedule (ArrDel15). Cancelled and
 * diverted flights have no arrival delay and are counted separately. The hour is the
 * scheduled departure hour, local time at the origin airport. Cause minutes are what
 * airlines report for late arrivals.
 *
 *   node scripts/lane2/fetch-flight-delays.mjs
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { today, writeDataModule } from "./lib.mjs";

const YEAR = 2025;
const url = (month) => `https://transtats.bts.gov/PREZIP/On_Time_Reporting_Carrier_On_Time_Performance_1987_present_${YEAR}_${month}.zip`;
const CAUSES = ["CarrierDelay", "WeatherDelay", "NASDelay", "SecurityDelay", "LateAircraftDelay"];

/** Split one CSV line, honoring quoted fields. */
function cells(line) {
  const out = [];
  let value = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === '"' && line[i + 1] === '"') value += line[++i];
      else if (c === '"') quoted = false;
      else value += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      out.push(value);
      value = "";
    } else value += c;
  }
  out.push(value);
  return out;
}

const tally = () => ({ scheduled: 0, completed: 0, late: 0, late60: 0, cancelled: 0, diverted: 0, causes: [0, 0, 0, 0, 0] });
const bucket = (map, key) => map.get(key) ?? map.set(key, tally()).get(key);

const all = tally();
const hours = new Map();
const monthHour = new Map();
const weekdays = new Map();
const airports = new Map();
const carriers = new Map();
const cities = new Map();

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bts-"));
for (let month = 1; month <= 12; month++) {
  const response = await fetch(url(month), { headers: { "User-Agent": "data-research-script/1.0" }, signal: AbortSignal.timeout(600_000) });
  if (!response.ok) throw new Error(`${url(month)}: HTTP ${response.status}`);
  const zip = path.join(dir, `${month}.zip`);
  fs.writeFileSync(zip, Buffer.from(await response.arrayBuffer()));

  const unzip = spawn("unzip", ["-p", zip, "*.csv"]);
  let index;
  let rows = 0;
  for await (const line of readline.createInterface({ input: unzip.stdout, crlfDelay: Infinity })) {
    const row = cells(line);
    if (!index) {
      index = Object.fromEntries(row.map((name, i) => [name, i]));
      for (const name of ["Month", "DayOfWeek", "Reporting_Airline", "Origin", "OriginCityName", "CRSDepTime", "ArrDelay", "ArrDel15", "Cancelled", "Diverted", ...CAUSES]) {
        if (index[name] === undefined) throw new Error(`missing column ${name}`);
      }
      continue;
    }
    const get = (name) => row[index[name]];
    if (Number(get("Month")) !== month) throw new Error(`row from the wrong month in ${month}`);
    const hour = Math.floor(Number(get("CRSDepTime")) / 100) % 24;
    const origin = get("Origin");
    cities.set(origin, get("OriginCityName"));
    const targets = [
      all,
      bucket(hours, hour),
      bucket(monthHour, `${month}|${hour}`),
      bucket(weekdays, Number(get("DayOfWeek"))),
      bucket(airports, `${origin}|${hour}`),
      bucket(carriers, `${get("Reporting_Airline")}|${hour}`),
    ];
    const cancelled = Number(get("Cancelled")) === 1;
    const diverted = Number(get("Diverted")) === 1;
    const late = get("ArrDel15") !== "" && Number(get("ArrDel15")) === 1;
    const completed = get("ArrDel15") !== "";
    for (const t of targets) {
      t.scheduled++;
      if (cancelled) t.cancelled++;
      else if (diverted) t.diverted++;
      if (completed) t.completed++;
      if (late) {
        t.late++;
        if (Number(get("ArrDelay")) >= 60) t.late60++;
        CAUSES.forEach((name, i) => (t.causes[i] += Number(get(name) || 0)));
      }
    }
    rows++;
  }
  fs.rmSync(zip);
  console.log(`${YEAR}-${month}: ${rows} flights`);
}
fs.rmdirSync(dir);

const pct = (part, whole, d = 1) => (whole ? Math.round((100 * part * 10 ** d) / whole) / 10 ** d : null);
const summary = (t) => ({
  flights: t.scheduled,
  latePct: pct(t.late, t.completed),
  late60Pct: pct(t.late60, t.completed),
  cancelledPct: pct(t.cancelled, t.scheduled, 2),
});
const add = (list) =>
  list.reduce((a, b) => {
    for (const k of ["scheduled", "completed", "late", "late60", "cancelled", "diverted"]) a[k] += b[k];
    b.causes.forEach((v, i) => (a.causes[i] += v));
    return a;
  }, tally());
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

const HOURS = [...hours.keys()].sort((a, b) => a - b).map((hour) => {
  const t = hours.get(hour);
  const minutes = t.causes.reduce((a, b) => a + b, 0);
  return { hour, ...summary(t), lateAircraftShare: pct(t.causes[4], minutes), causeMinutesPerFlight: t.completed ? Math.round((10 * minutes) / t.completed) / 10 : null, causes: t.causes.map((v) => (t.completed ? Math.round((100 * v) / t.completed) / 100 : 0)) };
});

const morningHours = range(5, 8);
const eveningHours = range(17, 20);
const pick = (map, key, list) => add(list.map((h) => map.get(`${key}|${h}`)).filter(Boolean));
const split = (map, key) => {
  const day = summary(add(range(0, 23).map((h) => map.get(`${key}|${h}`)).filter(Boolean)));
  const morning = summary(pick(map, key, morningHours));
  const evening = summary(pick(map, key, eveningHours));
  return { ...day, morningPct: morning.latePct, eveningPct: evening.latePct, morningFlights: morning.flights, eveningFlights: evening.flights };
};
const keys = (map) => [...new Set([...map.keys()].map((k) => k.split("|")[0]))];
const AIRPORTS = keys(airports)
  .map((code) => ({ code, city: cities.get(code), ...split(airports, code) }))
  .sort((a, b) => b.flights - a.flights)
  .slice(0, 40);
const CARRIERS = keys(carriers)
  .map((code) => ({ code, ...split(carriers, code) }))
  .sort((a, b) => b.flights - a.flights);

writeDataModule("src/data/lane2/flight-delays.data.ts", {
  script: "scripts/lane2/fetch-flight-delays.mjs",
  types: `export type HourRow = { hour: number; flights: number; latePct: number | null; late60Pct: number | null; cancelledPct: number | null; lateAircraftShare: number | null; causeMinutesPerFlight: number | null; causes: number[] };
export type SplitRow = { code: string; city?: string; flights: number; latePct: number | null; late60Pct: number | null; cancelledPct: number | null; morningPct: number | null; eveningPct: number | null; morningFlights: number; eveningFlights: number };`,
  exports: {
    RETRIEVED: { value: today() },
    YEAR: { value: YEAR },
    CAUSE_NAMES: { value: ["Airline", "Weather", "National aviation system", "Security", "Late-arriving aircraft"] },
    TOTAL: { value: { ...summary(all), diverted: all.diverted, cancelled: all.cancelled, late: all.late, morning: summary(add(morningHours.map((h) => hours.get(h)))), evening: summary(add(eveningHours.map((h) => hours.get(h)))), airports: keys(airports).length } },
    HOURS: { type: "HourRow[]", value: HOURS },
    MONTH_HOUR: { value: range(1, 12).map((m) => range(0, 23).map((h) => { const t = monthHour.get(`${m}|${h}`); return t && t.completed >= 500 ? pct(t.late, t.completed) : null; })) },
    WEEKDAYS: { value: range(1, 7).map((d) => ({ day: d, ...summary(weekdays.get(d)) })) },
    AIRPORTS: { type: "SplitRow[]", value: AIRPORTS },
    CARRIERS: { type: "SplitRow[]", value: CARRIERS },
  },
});
