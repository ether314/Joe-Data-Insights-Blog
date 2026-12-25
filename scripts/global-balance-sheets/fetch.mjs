#!/usr/bin/env node
/**
 * Fetches every figure in the global balance sheets story and writes
 * src/data/stories/global-balance-sheets.data.json.
 *
 * Usage: node scripts/global-balance-sheets/fetch.mjs
 *
 * Sources:
 *   BIS total credit statistics (bulk CSV): debt of households, companies and governments
 *   OECD international investment position: net position with the rest of the world
 *   OECD financial balance sheets: household financial assets and liabilities
 *   OECD annual national accounts: GDP in national currency
 * A value a source does not publish stays null. It is never zero.
 */
import fs from "node:fs";
import zlib from "node:zlib";
import { pathToFileURL } from "node:url";

const BIS_URL = "https://data.bis.org/static/bulk/WS_TC_csv_col.zip";
const OECD = "https://sdmx.oecd.org/public/rest/data";
const IIP_URL = `${OECD}/OECD.SDD.TPS,DSD_BOP@DF_IIP,1.0/.WXD.FA..LE...?startPeriod=2019-Q4&format=csvfile`;
const GDP_URL = `${OECD}/OECD.SDD.NAD,DSD_NAMAIN10@DF_TABLE1_EXPENDITURE,2.0/A..S1..B1GQ....XDC.V..?startPeriod=2019&format=csvfile`;
const HOUSEHOLD_URL = `${OECD}/OECD.SDD.NAD,DSD_NASEC20@DF_T720R_A,1.1/A...W+WXD.S1+S1M.............?startPeriod=2019&format=csvfile`;

const OUT = "src/data/stories/global-balance-sheets.data.json";
const BIS_AGGREGATES = new Set(["4T", "5A", "5R", "G2", "XM"]);
const BIS_NAMES = { CN: "China", HK: "Hong Kong", KR: "South Korea", TR: "Turkey" };
// OECD members only.
const OECD_NAMES = {
  AUS: "Australia", AUT: "Austria", BEL: "Belgium", CAN: "Canada", CHL: "Chile", COL: "Colombia",
  CRI: "Costa Rica", CZE: "Czechia", DNK: "Denmark", EST: "Estonia", FIN: "Finland", FRA: "France",
  DEU: "Germany", GRC: "Greece", HUN: "Hungary", ISL: "Iceland", IRL: "Ireland", ISR: "Israel",
  ITA: "Italy", JPN: "Japan", KOR: "South Korea", LVA: "Latvia", LTU: "Lithuania", LUX: "Luxembourg",
  MEX: "Mexico", NLD: "Netherlands", NZL: "New Zealand", NOR: "Norway", POL: "Poland", PRT: "Portugal",
  SVK: "Slovakia", SVN: "Slovenia", ESP: "Spain", SWE: "Sweden", CHE: "Switzerland", TUR: "Turkey",
  GBR: "United Kingdom", USA: "United States",
};

async function download(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(300_000) });
  if (!response.ok) throw new Error(`${response.status} from ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

/** The single file inside a zip archive, read through its central directory. */
export function unzipSingle(zip) {
  const end = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (end === -1) throw new Error("not a zip archive");
  const entry = zip.readUInt32LE(end + 16);
  const method = zip.readUInt16LE(entry + 10);
  const size = zip.readUInt32LE(entry + 20);
  const local = zip.readUInt32LE(entry + 42);
  const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
  const body = zip.subarray(start, start + size);
  return method === 0 ? body : zlib.inflateRawSync(body);
}

/** CSV with quoted fields, returned as objects keyed by the header row. */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (text[i + 1] === '"') field += text[++i];
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n") {
      row.push(field.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field || row.length) rows.push([...row, field]);
  const [header, ...body] = rows;
  header[0] = header[0].replace(/^\uFEFF/, "");
  return body.map((cells) => Object.fromEntries(header.map((name, i) => [name, cells[i] ?? ""])));
}

const number = (value) => (value === undefined || value === "" ? null : Number(value));
const round = (value, places = 1) => (value === null ? null : Number(value.toFixed(places)));
const add = (a, b) => (a === null || b === null ? null : a + b);
const byName = (a, b) => a.name.localeCompare(b.name);

export function buildDebt(rows) {
  const series = new Map();
  for (const r of rows) {
    if (r.TC_LENDERS !== "A" || r.TC_ADJUST !== "A") continue;
    series.set(`${r.BORROWERS_CTY}|${r.TC_BORROWERS}|${r.VALUATION}|${r.UNIT_TYPE}`, r);
  }
  const codes = [...new Set([...series.keys()].map((key) => key.split("|")[0]))]
    .filter((code) => !BIS_AGGREGATES.has(code));

  return codes
    .map((code) => {
      // Households and companies are published at market value only. Government debt uses
      // the nominal (face) value, so bond price swings do not count as debt repaid.
      const read = (borrower, valuation, unit, quarter) =>
        number(series.get(`${code}|${borrower}|${valuation}|${unit}`)?.[quarter]);
      const sector = (borrower, valuation) => ({
        y2019: round(read(borrower, valuation, "770", "2019-Q4")),
        y2020: round(read(borrower, valuation, "770", "2020-Q4")),
        y2025: round(read(borrower, valuation, "770", "2025-Q4")),
      });
      const total = (unit, quarter) =>
        add(read("P", "M", unit, quarter), read("G", "N", unit, quarter));
      const money2020 = total("XDC", "2020-Q4");
      const money2025 = total("XDC", "2025-Q4");
      const anyRow = series.get(`${code}|H|M|770`) ?? series.get(`${code}|P|M|770`);
      return {
        code,
        name: BIS_NAMES[code] ?? anyRow["Borrowers' country"],
        total: {
          y2019: round(total("770", "2019-Q4")),
          y2020: round(total("770", "2020-Q4")),
          y2025: round(total("770", "2025-Q4")),
        },
        moneyChangePct:
          money2020 === null || money2025 === null ? null : round(100 * (money2025 / money2020 - 1)),
        government: sector("G", "N"),
        households: sector("H", "M"),
        companies: sector("N", "M"),
      };
    })
    .sort(byName);
}

/** `${country}|${year}` to GDP in millions of national currency. */
export function buildGdp(rows) {
  const gdp = new Map();
  for (const r of rows) {
    if (r.OBS_VALUE === "" || r.UNIT_MEASURE !== "XDC") continue;
    gdp.set(`${r.REF_AREA}|${r.TIME_PERIOD}`, {
      value: Number(r.OBS_VALUE),
      currency: r.CURRENCY,
      mult: r.UNIT_MULT,
    });
  }
  return gdp;
}

/** A position as a share of the same year's GDP, only when currency and unit agree. */
function shareOfGdp(position, gdp) {
  if (!position || !gdp) return null;
  if (position.currency !== gdp.currency || position.mult !== gdp.mult) {
    throw new Error(`unit mismatch: ${JSON.stringify(position)} against ${JSON.stringify(gdp)}`);
  }
  return round((100 * position.value) / gdp.value);
}

const observation = (r) => ({ value: Number(r.OBS_VALUE), currency: r.CURRENCY, mult: r.UNIT_MULT });

export function buildNetPosition(rows, gdp) {
  const net = new Map();
  let usTrillionUsd = null;
  for (const r of rows) {
    if (r.ACCOUNTING_ENTRY !== "N" || r.MEASURE !== "FA" || r.OBS_VALUE === "") continue;
    if (r.UNIT_MEASURE !== "XDC") continue;
    // End of year: the fourth quarter, or the annual figure where no quarter is published.
    const match = /^(\d{4})(-Q4)?$/.exec(r.TIME_PERIOD);
    if (!match) continue;
    const key = `${r.REF_AREA}|${match[1]}`;
    if (!net.has(key) || match[2]) net.set(key, observation(r));
    if (r.REF_AREA === "USA" && r.TIME_PERIOD === "2025-Q4") {
      usTrillionUsd = round((Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT)) / 1e12);
    }
  }
  const countries = Object.entries(OECD_NAMES)
    .map(([code, name]) => ({
      code,
      name,
      y2020: shareOfGdp(net.get(`${code}|2020`), gdp.get(`${code}|2020`)),
      y2025: shareOfGdp(net.get(`${code}|2025`), gdp.get(`${code}|2025`)),
    }))
    .filter((c) => c.y2025 !== null)
    .sort(byName);
  return { usTrillionUsd, countries };
}

export function buildHouseholdWealth(rows, gdp) {
  const sides = new Map();
  for (const r of rows) {
    if (r.SECTOR !== "S1M" || r.INSTR_ASSET !== "F" || r.UNIT_MEASURE !== "XDC") continue;
    if (r.TRANSACTION !== "LE" || r.CONSOLIDATION !== "N" || r.COUNTERPART_SECTOR !== "S1") continue;
    if (r.OBS_VALUE === "" || !["A", "L"].includes(r.ACCOUNTING_ENTRY)) continue;
    const key = `${r.REF_AREA}|${r.TIME_PERIOD}|${r.ACCOUNTING_ENTRY}`;
    if (sides.has(key)) throw new Error(`two household values for ${key}`);
    sides.set(key, observation(r));
  }
  const net = (code, year) => {
    const assets = sides.get(`${code}|${year}|A`);
    const liabilities = sides.get(`${code}|${year}|L`);
    return assets && liabilities ? { ...assets, value: assets.value - liabilities.value } : null;
  };
  const us = net("USA", "2025");
  const countries = Object.entries(OECD_NAMES)
    .map(([code, name]) => ({
      code,
      name,
      y2020: shareOfGdp(net(code, "2020"), gdp.get(`${code}|2020`)),
      y2025: shareOfGdp(net(code, "2025"), gdp.get(`${code}|2025`)),
    }))
    .filter((c) => c.y2025 !== null)
    .sort(byName);
  return {
    usTrillionUsd: us ? round((us.value * 10 ** Number(us.mult)) / 1e12) : null,
    countries,
  };
}

async function main() {
  const [bisZip, iipCsv, gdpCsv, householdCsv] = [
    await download(BIS_URL),
    await download(IIP_URL),
    await download(GDP_URL),
    await download(HOUSEHOLD_URL),
  ];
  const gdp = buildGdp(parseCsv(gdpCsv.toString("utf8")));
  const data = {
    retrieved: new Date().toISOString().slice(0, 10),
    sources: { bis: BIS_URL, iip: IIP_URL, gdp: GDP_URL, households: HOUSEHOLD_URL },
    debt: buildDebt(parseCsv(unzipSingle(bisZip).toString("utf8"))),
    netPosition: buildNetPosition(parseCsv(iipCsv.toString("utf8")), gdp),
    householdWealth: buildHouseholdWealth(parseCsv(householdCsv.toString("utf8")), gdp),
  };
  fs.writeFileSync(OUT, `${JSON.stringify(data, null, 1)}\n`);
  console.log(
    `global-balance-sheets: ${data.debt.length} debt, ${data.netPosition.countries.length} net position, ` +
      `${data.householdWealth.countries.length} household rows`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
