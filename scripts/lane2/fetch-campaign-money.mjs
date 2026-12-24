// Federal Election Commission "all candidates" files: money reported by U.S. House
// candidates in each two-year cycle, with BEA's consumer price index for inflation.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fetchText, today, writeDataModule } from "./lib.mjs";

const FIRST = 1998;
const LAST = 2026;
const BULK = "https://www.fec.gov/files/bulk-downloads";
const UA = { "User-Agent": "data-research-script/1.0" };

async function candidates(year) {
  const name = `weball${String(year % 100).padStart(2, "0")}`;
  const res = await fetch(`${BULK}/${year}/${name}.zip`, { headers: UA });
  if (!res.ok) throw new Error(`FEC ${year}: ${res.status}`);
  const zip = join(mkdtempSync(join(tmpdir(), "fec-")), `${name}.zip`);
  writeFileSync(zip, Buffer.from(await res.arrayBuffer()));
  const rows = execFileSync("unzip", ["-p", zip], { maxBuffer: 2 ** 27 }).toString("latin1").trim().split("\n").map((l) => l.split("|"));
  if (rows.some((r) => r.length !== 30)) throw new Error(`FEC ${year}: unexpected column count`);
  return rows;
}

const money = (v) => {
  const n = Number(v || 0);
  if (Number.isNaN(n)) throw new Error(`not a number: ${v}`);
  return n;
};
// The FEC advises subtracting transfers between a candidate's own committees only
// when a row reports them in both directions. One-way transfers stay in receipts.
const parse = (r) => ({
  office: r[0][0],
  name: r[1].trim(),
  party: r[4].toUpperCase(),
  state: r[18],
  receipts: money(r[5]) - (money(r[8]) > 0 ? money(r[6]) : 0),
  transfers: money(r[8]) > 0 ? 0 : money(r[6]),
  own: money(r[11]) + money(r[12]),
  loans: money(r[12]),
  repaid: money(r[14]),
  people: money(r[17]),
  pacs: money(r[25]),
  through: r[27],
});

// One person can appear twice (for example under two districts). Keep the larger.
function house(rows) {
  const best = new Map();
  for (const c of rows.map(parse).filter((c) => c.office === "H")) {
    const key = `${c.name}|${c.state}`;
    if (!best.has(key) || c.receipts > best.get(key).receipts) best.set(key, c);
  }
  return [...best.values()];
}

// Monthly price index for consumer spending, averaged over each cycle's two years.
const bea = await fetchText("https://apps.bea.gov/national/Release/TXT/NipaDataM.txt");
const prices = new Map();
for (const m of bea.matchAll(/^DPCERG,(\d{4})M(\d\d),"?([\d.,]+)"?\s*$/gm)) prices.set(`${m[1]}-${m[2]}`, Number(m[3].replace(/,/g, "")));
if (prices.size < 500) throw new Error("price series missing");
const cyclePrice = (year) => {
  const values = [...prices].filter(([k]) => k.startsWith(`${year - 1}-`) || k.startsWith(`${year}-`)).map(([, v]) => v);
  if (values.length < (year === LAST ? 22 : 24)) throw new Error(`prices for ${year}: ${values.length} months`);
  return values.reduce((s, v) => s + v, 0) / values.length;
};
const latestPriceMonth = [...prices.keys()].sort().at(-1);

const millions = (v) => Math.round(v / 1e5) / 10;
const sum = (list, f) => list.reduce((s, c) => s + f(c), 0);
const CYCLES = [];
let latest;
for (let year = FIRST; year <= LAST; year += 2) {
  const list = house(await candidates(year));
  if (year === LAST) latest = list;
  CYCLES.push({
    year,
    candidates: list.filter((c) => c.receipts > 0).length,
    receipts: millions(sum(list, (c) => c.receipts)),
    own: millions(sum(list, (c) => c.own)),
    loans: millions(sum(list, (c) => c.loans)),
    repaid: millions(sum(list, (c) => c.repaid)),
    people: millions(sum(list, (c) => c.people)),
    pacs: millions(sum(list, (c) => c.pacs)),
    transfers: millions(sum(list, (c) => c.transfers)),
    dem: millions(sum(list.filter((c) => c.party === "DEM" || c.party === "DFL"), (c) => c.receipts)),
    rep: millions(sum(list.filter((c) => c.party === "REP"), (c) => c.receipts)),
    overMillion: list.filter((c) => c.receipts >= 1e6).length,
    bigSelf: list.filter((c) => c.own >= 1e6).length,
    // The same $1 million lines, held in the latest cycle's prices.
    overMillionReal: list.filter((c) => c.receipts / (cyclePrice(year) / cyclePrice(LAST)) >= 1e6).length,
    bigSelfReal: list.filter((c) => c.own / (cyclePrice(year) / cyclePrice(LAST)) >= 1e6).length,
    price: Math.round((cyclePrice(year) / cyclePrice(LAST)) * 10000) / 10000,
  });
}
const funded = latest.map((c) => c.receipts).filter((v) => v > 0).sort((a, b) => a - b);
const median = Math.round((funded[Math.floor((funded.length - 1) / 2)] + funded[Math.ceil((funded.length - 1) / 2)]) / 2);

// How far through November the latest filings reach, and how concentrated self-funding is.
const after = (d, mmddyyyy) => d && `${d.slice(6)}${d.slice(0, 2)}${d.slice(3, 5)}` >= `${mmddyyyy.slice(6)}${mmddyyyy.slice(0, 2)}${mmddyyyy.slice(3, 5)}`;
const own = latest.map((c) => c.own).sort((a, b) => b - a);
const COVERAGE = {
  median,
  afterElection: Math.round((100 * sum(latest.filter((c) => after(c.through, "11/04/2026")), (c) => c.receipts)) / sum(latest, (c) => c.receipts)),
  topTenShareOfOwn: Math.round((100 * own.slice(0, 10).reduce((s, v) => s + v, 0)) / own.reduce((s, v) => s + v, 0)),
};

// The statements the article makes about the file.
const page = (await fetchText("https://www.fec.gov/campaign-finance-data/all-candidates-file-description/")).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
for (const wording of ["regardless of when they are up for election", "If there are values in both of these fields"]) {
  if (!page.includes(wording)) throw new Error(`source wording changed: ${wording}`);
}

writeDataModule("src/data/lane2/campaign-money.data.ts", {
  script: "scripts/lane2/fetch-campaign-money.mjs",
  types: `export type HouseCycle = { year: number; candidates: number; receipts: number; own: number; loans: number; repaid: number; people: number; pacs: number; transfers: number; dem: number; rep: number; overMillion: number; bigSelf: number; overMillionReal: number; bigSelfReal: number; price: number };`,
  exports: {
    RETRIEVED: { value: today() },
    PRICE_MONTH: { value: latestPriceMonth },
    COVERAGE: { value: COVERAGE },
    CYCLES: { type: "HouseCycle[]", value: CYCLES },
  },
});
for (const c of CYCLES) console.log(c.year, "net own share", ((100 * (c.own - c.repaid)) / c.receipts).toFixed(1), "repaid", c.repaid, c.receipts, "real", Math.round(c.receipts / c.price), "own", c.own, (100 * c.own / c.receipts).toFixed(1) + "%", "people", c.people, "real", Math.round(c.people / c.price), "pacs", c.pacs, "D", c.dem, "R", c.rep, c.candidates, c.overMillion, c.bigSelf, c.price);
console.log(COVERAGE, latestPriceMonth);
