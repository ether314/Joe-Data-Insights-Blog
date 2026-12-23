// CPSC recall API: recalls per year, country of manufacture, hazards, size and sellers.
import { fetchJson, today, writeDataModule } from "./lib.mjs";

const FIRST = 2000;
const LAST = 2025; // latest complete year
const data = await fetchJson(`https://www.saferproducts.gov/RestWebServices/Recall?format=json&RecallDateStart=${FIRST}-01-01&RecallDateEnd=${LAST}-12-31`);
if (new Set(data.map((r) => r.RecallNumber)).size !== data.length) throw new Error("duplicate recall numbers");

const HAZARDS = [
  ["Fire or burn", /fire|burn/],
  ["Strangling, entrapment or suffocation", /strang|entrap|suffoc/],
  ["Fall", /\bfall/],
  ["Swallowing", /ingest|swallow/],
  ["Poisoning or child-resistant packaging", /poison|child.resistant/],
  ["Tip-over", /tip.?over|tipping/],
  ["Cuts", /lacerat|cut hazard/],
  ["Choking", /chok/],
  ["Crash or collision", /crash|collision/],
  ["Electric shock", /shock|electrocu/],
  ["Lead", /\blead\b(?!\s+to\b)/],
  ["Drowning", /drown/],
];

const text = (list) => (list ?? []).map((x) => x.Name ?? "").join(" ");
/** Units for a recall: the first figure in its first product entry, e.g. "About 1.2 million". */
function units(r) {
  const m = /(\d[\d,]*(?:\.\d+)?)\s*(million)?/i.exec(r.Products?.[0]?.NumberOfUnits ?? "");
  return m ? Number(m[1].replaceAll(",", "")) * (m[2] ? 1e6 : 1) : null;
}
const median = (v) => {
  const s = [...v].sort((a, b) => a - b);
  return Math.round((s[Math.floor((s.length - 1) / 2)] + s[Math.ceil((s.length - 1) / 2)]) / 2);
};

const YEARS = [];
for (let year = FIRST; year <= LAST; year++) {
  const rows = data.filter((r) => Number(r.RecallDate.slice(0, 4)) === year);
  if (rows.length < 100) throw new Error(`too few recalls in ${year}`);
  const countries = rows.map((r) => (r.ManufacturerCountries ?? []).map((c) => c.Country));
  const hazardText = rows.map((r) => text(r.Hazards).toLowerCase());
  const sizes = rows.map(units).filter((v) => v !== null);
  YEARS.push({
    year,
    total: rows.length,
    china: countries.filter((c) => c.includes("China")).length,
    noCountry: countries.filter((c) => c.length === 0).length,
    amazon: rows.filter((r) => /amazon/i.test(`${text(r.Retailers)} ${r.SoldAtLabel ?? ""}`)).length,
    // Remedy options are a structured field; a notice can offer more than one.
    remedyListed: rows.filter((r) => r.RemedyOptions?.length).length,
    refund: rows.filter((r) => r.RemedyOptions?.some((o) => o.Option === "Refund")).length,
    repair: rows.filter((r) => r.RemedyOptions?.some((o) => o.Option === "Repair")).length,
    replace: rows.filter((r) => r.RemedyOptions?.some((o) => o.Option === "Replace")).length,
    // Titles often say "Violates the mandatory standard" when the hazard text does not.
    violation: rows.filter((r, i) => /violat|mandatory|(do|does) not (comply|meet)|fails? to (meet|comply)/.test(`${(r.Title ?? "").toLowerCase()} ${hazardText[i]}`)).length,
    medianUnits: median(sizes),
    unitsKnown: sizes.length,
    under10k: sizes.filter((v) => v < 10_000).length,
    over100k: sizes.filter((v) => v >= 100_000).length,
    hazards: HAZARDS.map(([, pattern]) => hazardText.filter((h) => pattern.test(h)).length),
    otherHazard: hazardText.filter((h) => !HAZARDS.some(([, pattern]) => pattern.test(h))).length,
  });
}

writeDataModule("src/data/lane2/product-recalls.data.ts", {
  script: "scripts/lane2/fetch-product-recalls.mjs",
  types: `export type RecallYear = { year: number; total: number; china: number; noCountry: number; amazon: number; violation: number; medianUnits: number; unitsKnown: number; under10k: number; over100k: number; remedyListed: number; refund: number; repair: number; replace: number; hazards: number[]; otherHazard: number };`,
  exports: {
    RETRIEVED: { value: today() },
    HAZARD_LABELS: { type: "string[]", value: HAZARDS.map(([label]) => label) },
    YEARS: { type: "RecallYear[]", value: YEARS },
  },
});
