// Executive orders from the Federal Register API: every numbered order since late 1993,
// counted by year and by presidential term.
import { fetchJson, fetchText, today, writeDataModule } from "./lib.mjs";

const TERM_STARTS = [1997, 2001, 2005, 2009, 2013, 2017, 2021, 2025];

const query = new URLSearchParams([
  ["conditions[type][]", "PRESDOCU"],
  ["conditions[presidential_document_type][]", "executive_order"],
  ["per_page", "1000"],
  ["order", "oldest"],
  ...["executive_order_number", "signing_date", "publication_date", "president", "title", "document_number"].map((f) => ["fields[]", f]),
]);
const docs = [];
let url = `https://www.federalregister.gov/api/v1/documents.json?${query}`;
let expected;
while (url) {
  const page = await fetchJson(url);
  expected ??= page.count;
  docs.push(...page.results);
  url = page.next_page_url;
}
if (docs.length !== expected) throw new Error(`got ${docs.length} of ${expected}`);

// One entry per order number; corrections republish a number, unnumbered documents are not orders.
const byNumber = new Map();
let lastPublished = "";
for (const d of docs) {
  if (!d.executive_order_number) continue;
  if (!/^\d+$/.test(d.executive_order_number)) throw new Error(`unexpected number ${d.executive_order_number}`);
  if (d.publication_date > lastPublished) lastPublished = d.publication_date;
  const n = Number(d.executive_order_number);
  const known = byNumber.get(n);
  if (!known || d.signing_date < known.date) byNumber.set(n, { n, date: d.signing_date, president: d.president.name, id: d.president.identifier, title: d.title });
}
const orders = [...byNumber.values()].sort((a, b) => a.n - b.n);
const first = orders[0].n;
const last = orders.at(-1).n;
// Orders are numbered consecutively, so a gap would mean the list is incomplete.
if (last - first + 1 !== orders.length || orders.some((o) => !o.date)) throw new Error("order numbers have gaps");

const lastSigned = orders.map((o) => o.date).sort().at(-1);
const thisYear = Number(lastSigned.slice(0, 4));
const monthDayLast = lastSigned.slice(5);

const YEARS = [];
for (let year = 1994; year <= thisYear; year++) {
  const list = orders.filter((o) => o.date.startsWith(`${year}-`));
  YEARS.push({ year, count: list.length, sameDate: list.filter((o) => o.date.slice(5) <= monthDayLast).length });
}

const dayOfTerm = (date, start) => Math.round((Date.parse(date) - Date.parse(`${start}-01-20`)) / 864e5) + 1;
const windowDays = dayOfTerm(lastSigned, TERM_STARTS.at(-1));
const counted = new Set();
const terms = TERM_STARTS.map((start) => {
  // The president who signed most orders in the term's first year holds the term.
  const opening = orders.filter((o) => o.date > `${start}-01-20` && o.date < `${start + 1}-01-20`);
  const id = opening.map((o) => o.id).sort((a, b) => opening.filter((o) => o.id === b).length - opening.filter((o) => o.id === a).length)[0];
  const list = orders.filter((o) => o.id === id && o.date >= `${start}-01-20` && o.date <= `${start + 4}-01-20`);
  for (const o of list) {
    if (counted.has(o.n)) throw new Error(`order ${o.n} counted twice`);
    counted.add(o.n);
  }
  return { start, president: opening.find((o) => o.id === id).president, list };
});
const missed = orders.filter((o) => o.date > "1997-01-20" && !counted.has(o.n));
if (missed.length) throw new Error(`orders outside every term: ${missed.map((o) => `${o.n} ${o.date} ${o.id}`).join(", ")}`);

const TERMS = terms.map(({ start, president, list }) => ({
  start,
  president,
  total: list.length,
  byNow: list.filter((o) => dayOfTerm(o.date, start) <= windowDays).length,
  firstYear: list.filter((o) => dayOfTerm(o.date, start) <= 365).length,
}));

// Running total by day of term, every 30 days plus the latest day.
const days = [...new Set([...Array.from({ length: 49 }, (_, i) => Math.max(1, i * 30)), windowDays, 1462])].sort((a, b) => a - b);
const CURVE = days.map((day) => {
  const row = { day };
  for (const { start, list } of terms) {
    if (start === TERM_STARTS.at(-1) && day > windowDays) continue;
    row[`t${start}`] = list.filter((o) => dayOfTerm(o.date, start) <= day).length;
  }
  return row;
});

const MONTHS = [];
for (let y = thisYear - 1; y <= thisYear; y++) {
  for (let m = 1; m <= 12; m++) {
    const key = `${y}-${String(m).padStart(2, "0")}`;
    if (key > lastSigned.slice(0, 7)) break;
    MONTHS.push({ month: key, count: orders.filter((o) => o.date.startsWith(key)).length });
  }
}

// Totals for terms before this data, and the latest order listed, from the American Presidency Project.
const app = (await fetchText("https://www.presidency.ucsb.edu/statistics/data/executive-orders")).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
const listed = (pattern) => {
  const m = app.match(pattern);
  if (!m) throw new Error(`not found on the Presidency Project page: ${pattern}`);
  return m.slice(1).map((v) => Number(v.replace(/,/g, "")));
};
const [carter] = listed(/Jimmy Carter \(D\) Total ([\d,]+)/);
const [reaganFirst] = listed(/Ronald Reagan \(R\) Total .{0,60}? I (\d+) /);
const [bushFirst] = listed(/George Bush \(R\) Total (\d+)/);
const [clinton] = listed(/William J\. Clinton \(D\) Total (\d+)/);
const [fdrPerYear] = listed(/Franklin D\. Roosevelt \(D\) Total [\d,]+ (\d+)/);
const [termTotal, termLast] = listed(/Donald J\. Trump - II \(R\) Total (\d+) .{0,30}?14147 - (\d+)/);
const EARLIER = { carter, reaganFirst, bushFirst, clintonFirst: clinton - TERMS[0].total, fdrPerYear };
const LISTED = { total: termTotal, last: termLast };
const outgoing = orders.filter((o) => o.date >= `${thisYear - 1}-01-01` && o.date <= `${thisYear - 1}-01-20` && o.president !== TERMS.at(-1).president).length;

// The statement the article makes about numbering.
const page = (await fetchText("https://www.archives.gov/federal-register/executive-orders/about.html")).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
if (!page.includes("numbered consecutively")) throw new Error("source wording changed");

writeDataModule("src/data/lane2/executive-orders.data.ts", {
  script: "scripts/lane2/fetch-executive-orders.mjs",
  types: `export type OrderTerm = { start: number; president: string; total: number; byNow: number; firstYear: number };`,
  exports: {
    RETRIEVED: { value: today() },
    LAST_SIGNED: { value: lastSigned },
    LAST_PUBLISHED: { value: lastPublished },
    WINDOW_DAYS: { value: windowDays },
    NUMBERS: { value: { first, last } },
    LATEST: { value: { number: last, date: orders.at(-1).date, title: orders.at(-1).title } },
    YEARS: { value: YEARS },
    TERMS: { type: "OrderTerm[]", value: TERMS },
    CURVE: { type: "Record<string, number>[]", value: CURVE },
    EARLIER: { value: EARLIER },
    LISTED: { value: LISTED },
    OUTGOING: { value: outgoing },
    MONTHS: { value: MONTHS },
  },
});
console.log(lastSigned, lastPublished, windowDays, first, last);
console.log(TERMS, EARLIER, LISTED, outgoing);
console.log(YEARS.map((y) => `${y.year}:${y.count}/${y.sameDate}`).join(" "));
