// FDIC BankFind summary: year-end counts of insured banks, branches, openings and closures.
import { fetchJson, today, writeDataModule } from "./lib.mjs";

const API = "https://api.fdic.gov/banks/summary";
const rows = async (query) => (await fetchJson(`${API}?${query}&limit=1000`)).data.map((r) => r.data);

const national = await rows("filters=STALP:USA&sort_by=YEAR&sort_order=ASC");
const LAST = Math.max(...national.map((r) => Number(r.YEAR)));
const by = new Map(national.map((r) => [`${r.YEAR}-${r.CB_SI}`, r]));
const row = (year, type) => by.get(`${year}-${type}`) ?? {};
const n = (v) => v ?? 0;

/**
 * Commercial banks. MERGERS on these rows also includes failed savings institutions
 * that commercial banks absorbed (`tofail`), which never were commercial banks.
 * Savings institutions are counted in SAVINGS (BANKS is empty for them before 2019).
 */
const YEARS = [];
for (let year = 1934; year <= LAST; year++) {
  const cb = row(year, "CB");
  if (!cb.BANKS) throw new Error(`no commercial bank count for ${year}`);
  YEARS.push({
    year,
    banks: cb.BANKS,
    oneOfficeBanks: n(cb.UNIT),
    // Branches exclude head offices, so they are comparable for both bank types.
    commercialBranches: n(cb.BRANCHES),
    allBranches: year >= 1984 ? n(cb.BRANCHES) + n(row(year, "SI").BRANCHES) : null,
    savingsInstitutions: year >= 1984 ? n(row(year, "SI").SAVINGS) : null,
    newCharters: n(cb.New_Char),
    conversions: n(cb.REL_CO),
    voluntaryMergers: n(cb.UNASSIST),
    failureMergers: n(cb.MERGERS) - n(cb.tofail),
    payoffs: n(cb.PAID_OFF),
    other: n(cb.OTHER),
  });
}

const stateRows = async (year) => {
  const list = await rows(`filters=${encodeURIComponent(`YEAR:${year} AND CB_SI:CB`)}&fields=STNAME,STALP,BANKS`);
  // "USA" and "US" are national subtotals.
  return new Map(list.filter((r) => !["USA", "US"].includes(r.STALP) && !/Territories/.test(r.STNAME)).map((r) => [r.STALP, r]));
};
const then = await stateRows(1984);
const now = await stateRows(LAST);
const STATES = [...then.values()]
  .map((r) => ({ code: r.STALP, name: r.STNAME, then: n(r.BANKS), now: n(now.get(r.STALP)?.BANKS) }))
  .filter((s) => s.then >= 20)
  .sort((a, b) => b.then - a.then);

writeDataModule("src/data/lane2/bank-counts.data.ts", {
  script: "scripts/lane2/fetch-bank-counts.mjs",
  types: `export type BankYear = { year: number; banks: number; oneOfficeBanks: number; commercialBranches: number; allBranches: number | null; savingsInstitutions: number | null; newCharters: number; conversions: number; voluntaryMergers: number; failureMergers: number; payoffs: number; other: number };
export type BankState = { code: string; name: string; then: number; now: number };`,
  exports: {
    RETRIEVED: { value: today() },
    FIRST_BASE: { value: 1984 },
    LAST_YEAR: { value: LAST },
    YEARS: { type: "BankYear[]", value: YEARS },
    STATES: { type: "BankState[]", value: STATES },
  },
});
