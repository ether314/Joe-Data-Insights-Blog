// Consumer spending on gambling from BEA's national accounts (NIPA flat files),
// annual since 1959 and monthly since January of last year.
import { fetchText, today, writeDataModule } from "./lib.mjs";

const BASE = "https://apps.bea.gov/national/Release/TXT/";
const ILLEGAL = "https://apps.bea.gov/scb/issues/2021/02-february/0221-illegal-activity.htm";
const FIRST_YEAR = 1959;
// series code -> [label in BEA's series register, key]
const SERIES = {
  DGAMRC: ["Gambling (91)", "total"],
  DCASRC: ["Casino gambling", "casino"],
  DLOTRC: ["Lotteries", "lottery"],
  DPARRC: ["Pari-mutuel net receipts", "racing"],
  DPCERC: ["Personal consumption expenditures", "pce"],
  DPCERG: ["Personal consumption expenditures", "pcePrice"],
  B230RC: ["Population", "population"],
};
const need = (ok, what) => {
  if (!ok) throw new Error(what);
};
const fields = (line) => [...line.matchAll(/"((?:[^"]|"")*)"|([^,]+)/g)].map((m) => m[1] ?? m[2]);

const register = new Map((await fetchText(`${BASE}SeriesRegister.txt`)).split(/\r?\n/).map((l) => [l.slice(0, l.indexOf(",")), fields(l)[1]]));
for (const [code, [label]] of Object.entries(SERIES)) {
  need(register.get(code)?.startsWith(label), `${code} is now "${register.get(code)}"`);
}

async function read(file) {
  const rows = new Map();
  for (const line of (await fetchText(BASE + file)).split(/\r?\n/)) {
    const code = line.slice(0, line.indexOf(","));
    if (!SERIES[code]) continue;
    const [, period, value] = fields(line);
    const row = rows.get(period) ?? { period };
    row[SERIES[code][1]] = Number(value.replace(/,/g, ""));
    rows.set(period, row);
  }
  return [...rows.values()].sort((a, b) => a.period.localeCompare(b.period));
}

const complete = (row) => Object.values(SERIES).every(([, key]) => Number.isFinite(row[key]));
const annual = (await read("NipaDataA.txt")).filter((r) => Number(r.period) >= FIRST_YEAR);
const lastYear = Number(annual[annual.length - 1].period);
const monthly = (await read("NipaDataM.txt")).filter((r) => r.period >= `${lastYear}M01`);
need(annual.length === lastYear - FIRST_YEAR + 1, "a year is missing");
for (const row of [...annual, ...monthly]) {
  need(complete(row), `incomplete row ${row.period}`);
  need(Math.abs(row.casino + row.lottery + row.racing - row.total) <= 3, `types do not add up in ${row.period}`);
}

// The reading of "gambling spending" as losses net of winnings rests on this wording.
const article = (await fetchText(ILLEGAL)).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
need(article.includes("defines the output of gambling providers as the difference between losses and wins"), "definition wording changed");
need(/\$11 billion on illegal gambling/.test(article), "illegal gambling estimate changed");

const types = `export type GamblingRow = {
  period: string;
  /** Millions of dollars; monthly figures are seasonally adjusted annual rates. */
  total: number;
  casino: number;
  lottery: number;
  racing: number;
  pce: number;
  pcePrice: number;
  /** Thousands of people. */
  population: number;
};
`;
writeDataModule("src/data/lane2/gambling.data.ts", {
  script: "scripts/lane2/fetch-gambling.mjs",
  types,
  exports: {
    ANNUAL: { type: "GamblingRow[]", value: annual },
    MONTHS: { type: "GamblingRow[]", value: monthly },
    ILLEGAL_2017: { value: 11e9 },
    RETRIEVED: { value: today() },
  },
});
console.log("annual", annual.at(-1), "month", monthly.at(-1));
