// IRS weekly filing season statistics (one spring week and one autumn week a
// year), the U.S. consumer price index as republished by the OECD, and the
// figures quoted from Treasury, IRS and Taxpayer Advocate pages.
import { fetchText, mapLimit, today, writeDataModule } from "./lib.mjs";

const INDEX = "https://www.irs.gov/newsroom/filing-season-statistics-by-year";
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const FIRST = 2015;

const index = await fetchText(INDEX);
const weeks = new Map();
for (const [, path, month, day, year] of index.matchAll(/href="(\/newsroom\/[^"]*week-ending-([a-z]+)-(\d+)-(20\d\d))"/g)) {
  const m = MONTHS.indexOf(month.slice(0, 3)) + 1;
  weeks.set(path, { path, date: `${year}-${String(m).padStart(2, "0")}-${day.padStart(2, "0")}`, year: Number(year) });
}
const latest = Math.max(...[...weeks.values()].map((w) => w.year));
const picks = [];
for (let year = FIRST; year <= latest; year++) {
  const mine = [...weeks.values()].filter((w) => w.year === year);
  // Spring: the week ending closest to May 10, a few weeks after the usual deadline.
  const spring = mine
    .filter((w) => w.date >= `${year}-04-30` && w.date <= `${year}-05-20`)
    .sort((a, b) => Math.abs(Date.parse(a.date) - Date.parse(`${year}-05-10`)) - Math.abs(Date.parse(b.date) - Date.parse(`${year}-05-10`)))[0];
  if (!spring) throw new Error(`${year}: no spring week`);
  picks.push({ ...spring, season: "spring" });
  // Autumn: the last week published in October. 2017 has none.
  const autumn = mine.filter((w) => w.date >= `${year}-10-01` && w.date < `${year}-11-01`).sort((a, b) => b.date.localeCompare(a.date))[0];
  if (autumn) picks.push({ ...autumn, season: "autumn" });
}

const clean = (html) => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&#160;/g, " ").replace(/\s+/g, " ").trim();
function number(text, what) {
  const m = /^\$?\s*([\d,]+(?:\.\d+)?)\s*(billion\b|million\b|B\b|M\b)?/i.exec(text.replace(/\*/g, "").trim());
  if (!m) throw new Error(`cannot read ${what}: "${text}"`);
  return Number(m[1].replaceAll(",", "")) * ({ billion: 1e9, million: 1e6, b: 1e9, m: 1e6 }[m[2]?.toLowerCase()] ?? 1);
}
const ROWS = {
  received: /^Total (returns received|receipts)/i,
  processed: /^Total (returns )?processed/i,
  refunds: /^(Total )?number of refunds|^Total refunds? number/i,
  amount: /^(Total )?amount refunded$|^Total refunds? amount/i,
  average: /^Average refund amount/i,
};

const WEEKS = await mapLimit(picks, 3, async (p) => {
  const html = await fetchText(`https://www.irs.gov${p.path}`);
  const rows = [...html.matchAll(/<tr[\s\S]*?<\/tr>/g)].map(([tr]) =>
    // Some pages split "$270.989 Billion" over two cells, with empty cells around it.
    [...tr.matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)]
      .map(([, c]) => clean(c))
      .reduce((cells, c) => {
        if (/^(billion|million)$/i.test(c)) cells[cells.length - 1] += ` ${c}`;
        else if (c) cells.push(c);
        return cells;
      }, []),
  );
  const out = { year: p.year, season: p.season, date: p.date, url: `https://www.irs.gov${p.path}` };
  // Older pages head the refund rows "Total Refunds:", then "Number", "Amount", "Average refund".
  // Labels carry footnote marks such as "[1]" or "1]".
  const labels = rows.map((r) => (r[0] ?? "").replace(/\[?\s*\d\s*\]/g, "").replace(/[:*]/g, "").trim());
  const section = labels.findIndex((l) => /^total refunds$/i.test(l));
  const under = { refunds: /^number$/i, amount: /^amount$/i, average: /^average refund/i };
  for (const [key, label] of Object.entries(ROWS)) {
    let at = labels.findIndex((l) => label.test(l));
    if (section >= 0 && under[key]) at = labels.findIndex((l, i) => i > section && i <= section + 3 && under[key].test(l));
    const row = rows[at];
    if (!row || row.length < 3) throw new Error(`${p.date}: no ${key} row in ${JSON.stringify(rows.map((r) => r[0]))}`);
    // Columns are the previous year, then this year.
    out[key] = number(row[2], `${p.date} ${key}`);
    out[`${key}Before`] = number(row[1], `${p.date} ${key} before`);
  }
  for (const s of ["", "Before"]) {
    // At least one page prints a total in billions without the word. The check
    // against the stated average below confirms the reading.
    if (out[`amount${s}`] < 1000) out[`amount${s}`] *= 1e9;
    const implied = out[`amount${s}`] / out[`refunds${s}`];
    if (Math.abs(implied / out[`average${s}`] - 1) > 0.01) throw new Error(`${p.date}${s}: average ${out[`average${s}`]} but total/number ${implied.toFixed(0)}`);
  }
  // October 2020 counts interest-only payments to people already refunded. Take
  // them out of that week, keeping the published figures beside the result.
  const note = clean(html);
  const extra = /includes interest only refunds for approximately ([\d.]+) million taxpayers/i.exec(note);
  if (extra) {
    const paid = /amount of interest paid was nearly \$([\d.]+) million/i.exec(note);
    if (!paid) throw new Error(`${p.date}: interest-only refunds without an amount`);
    out.published = { refunds: out.refunds, amount: out.amount, average: out.average };
    out.interestOnly = Number(extra[1]) * 1e6;
    out.refunds -= out.interestOnly;
    out.amount -= Number(paid[1]) * 1e6;
    out.average = Math.round(out.amount / out.refunds);
  }
  return out;
});
if (WEEKS.filter((w) => w.interestOnly).map((w) => w.date).join() !== "2020-10-16") throw new Error("interest-only note moved");
WEEKS.sort((a, b) => a.date.localeCompare(b.date));

// April of each year: most refunds are paid in the spring.
const csv = (await fetchText("https://sdmx.oecd.org/public/rest/data/OECD.SDD.TPS,DSD_PRICES@DF_PRICES_ALL,1.0/USA.M.N.CPI.IX._T.N._Z?startPeriod=2015-01&dimensionAtObservation=AllDimensions&format=csvfilewithlabels")).trim().split(/\r?\n/);
// Labels contain commas inside quotes.
const fields = (line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, ""));
const head = fields(csv[0]);
const [time, value] = ["TIME_PERIOD", "OBS_VALUE"].map((c) => head.indexOf(c));
if (time < 0 || value < 0) throw new Error(`price file columns: ${head}`);
const index_ = new Map(csv.slice(1).map(fields).map((c) => [c[time], Number(c[value])]));
const PRICES = [...new Set(WEEKS.map((w) => w.year))].map((year) => {
  const april = index_.get(`${year}-04`);
  if (!(april > 50 && april < 300)) throw new Error(`no April price index for ${year}`);
  return [year, april];
});

const text = async (url) => clean((await fetchText(url)).replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")).replace(/&rsquo;|&#8217;/g, "’");
function found(page, re, what) {
  const m = re.exec(page);
  if (!m) throw new Error(`${what}: not found on its page`);
  return m.slice(1).map((v) => Number(v.replaceAll(",", "")));
}
const TREASURY_URL = "https://home.treasury.gov/news/press-releases/sb0517";
const treasury = await text(TREASURY_URL);
const claimed = (re, what) => {
  const [millions, average] = found(treasury, re, what);
  return { filers: millions * 1e6, average };
};
const DEDUCTIONS = [
  { name: "Enhanced deduction for seniors", ...claimed(/Over ([\d.]+) million seniors have claimed the Enhanced Deduction for Seniors\s*, with an average deduction of over \$([\d,]+)/i, "seniors") },
  { name: "Overtime pay", ...claimed(/Over ([\d.]+) million filers have claimed No Tax on Overtime\s*, with an average deduction of over \$([\d,]+)/i, "overtime") },
  { name: "Tips", ...claimed(/Over ([\d.]+) million filers have claimed No Tax on Tips\s*, with an average deduction of over \$([\d,]+)/i, "tips") },
];

const advocate = await text("https://www.taxpayeradvocate.irs.gov/reports/2027-objectives-report-to-congress/filing-season-review-27");
const [paperNow, paperBefore] = found(advocate, /paper check refunds issued from January 1 through May 26, 2026, to ([\d.]+) million from ([\d.]+) million/i, "paper checks");
const [depositShare, depositBefore] = found(advocate, /direct deposit to about (\d+)%, up from (\d+)%/i, "direct deposit");

const notice = await text("https://www.irs.gov/newsroom/irs-announces-no-changes-to-individual-information-returns-or-withholding-tables-for-2025-under-the-one-big-beautiful-bill-act");
if (!/withholding tables will not be updated for these provisions for TY 2025/i.test(notice)) throw new Error("withholding notice wording changed");

writeDataModule("src/data/lane2/refunds.data.ts", {
  script: "scripts/lane2/fetch-refunds.mjs",
  types: `export type FilingWeek = { year: number; season: "spring" | "autumn"; date: string; url: string; received: number; receivedBefore: number; processed: number; processedBefore: number; refunds: number; refundsBefore: number; amount: number; amountBefore: number; average: number; averageBefore: number; interestOnly?: number; published?: { refunds: number; amount: number; average: number } };`,
  exports: {
    RETRIEVED: { value: today() },
    WEEKS: { type: "FilingWeek[]", value: WEEKS },
    PRICES: { type: "[year: number, aprilIndex: number][]", value: PRICES },
    DEDUCTIONS: { type: "{ name: string; filers: number; average: number }[]", value: DEDUCTIONS },
    PAYMENTS: { value: { paperNow: paperNow * 1e6, paperBefore: paperBefore * 1e6, depositShare, depositBefore } },
  },
});
for (const w of WEEKS) console.log(w.date, w.season, w.average, w.averageBefore, w.refunds, (w.amount / 1e9).toFixed(1), w.received);
