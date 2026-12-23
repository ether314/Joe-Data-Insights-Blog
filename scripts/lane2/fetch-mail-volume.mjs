// U.S. Postal Service historian: first-class mail since 1926; all mail, post offices and money since 1789.
import { fetchText, today, writeDataModule } from "./lib.mjs";

const BASE = "https://about.usps.com/who/profile/history";

async function table(page) {
  const html = await fetchText(`${BASE}/${page}.htm`);
  return [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)]
    .map((row) => [...row[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((c) => c[1].replace(/<[^>]+>|&nbsp;/g, "").trim()))
    .filter((cells) => /^\d{4}/.test(cells[0] ?? ""));
}
/** Blank and "--" cells mean the figure is not available. */
const figure = (cell) => (/\d/.test(cell ?? "") ? Number(cell.replace(/\D/g, "")) : null);

const FIRST_CLASS = (await table("first-class-mail-since-1926")).map((c) => ({ year: Number(c[0].slice(0, 4)), millions: figure(c[1]) }));
const HISTORY = (await table("pieces-of-mail-since-1789")).map((c) => ({
  year: Number(c[0].slice(0, 4)),
  pieces: figure(c[1]),
  offices: figure(c[2]),
  income: figure(c[3]),
  expenses: figure(c[4]),
}));

for (const [name, rows, first] of [["first-class", FIRST_CLASS, 1926], ["history", HISTORY, 1789]]) {
  if (rows[0].year !== first || rows.some((r, i) => r.year !== first + i)) throw new Error(`${name} years are not consecutive`);
}
const gaps = FIRST_CLASS.filter((r) => !r.millions).map((r) => r.year);
if (gaps.join() !== "1943") throw new Error(`unexpected first-class gaps: ${gaps}`);

writeDataModule("src/data/lane2/mail-volume.data.ts", {
  script: "scripts/lane2/fetch-mail-volume.mjs",
  types: `export type FirstClassYear = { year: number; millions: number | null };
/** Pieces of all mail, post offices, and income and expenses in dollars of the time. */
export type PostalYear = { year: number; pieces: number | null; offices: number | null; income: number | null; expenses: number | null };`,
  exports: {
    RETRIEVED: { value: today() },
    FIRST_CLASS: { type: "FirstClassYear[]", value: FIRST_CLASS },
    HISTORY: { type: "PostalYear[]", value: HISTORY },
  },
});
