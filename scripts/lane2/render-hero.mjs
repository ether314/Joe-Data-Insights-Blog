/**
 * Renders the lane 2 hero images (1600x900 PNG) from the generated data modules.
 * Listing thumbnails crop the sides, so text and marks stay in the middle 900px.
 *
 *   node --experimental-strip-types scripts/lane2/render-hero.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { REPO_ROOT } from "./lib.mjs";

const load = (name) => import(path.join(REPO_ROOT, "src/data/lane2", `${name}.data.ts`));
const asteroids = await load("asteroid-passes");
const quakes = await load("earthquake-counts");
const migration = await load("irs-migration");
const overdose = await load("overdose-deaths");
const customs = await load("customs-duties");
const noise = await load("noise-complaints");
const floods = await load("flood-days");
const recalls = await load("vehicle-recalls");
const planets = await load("exoplanets");
const tornadoes = await load("tornadoes");
const parks = await load("park-visits");
const flights = await load("flight-delays");
const banks = await load("bank-counts");
const nobel = await load("nobel-ages");
const lakes = await load("lake-levels");
const hurricanes = await load("hurricane-season");
const federal = await load("federal-rules");
const mailData = await load("mail-volume");
const lightningData = await load("lightning-deaths");
const laserData = await load("laser-strikes");
const iceData = await load("sea-ice");
const degreeData = await load("degrees");
const householdData = await load("households");
const movingData = await load("moving");
const pilotData = await load("pilots");
const beerData = await load("beer");
const bankruptcyData = await load("bankruptcy");
const heatingData = await load("heating");
const droughtData = await load("drought");
const wildfireData = await load("wildfire");
const interestData = await load("interest");
const co2Data = await load("co2");
const populationData = await load("population");
const saltLakeData = await load("salt-lake");
const screeningsData = await load("screenings");
const refundsData = await load("refunds");
const corpData = await load("corporate-tax");
const wealthData = await load("wealth");
const campaignData = await load("campaign-money");
const ordersData = await load("executive-orders");
const bondData = await load("savings-bonds");
const gamblingData = await load("gambling");
const auditData = await load("irs-audits");
const droneData = await load("drone-sightings");
const driverData = await load("drivers");
const ecommerceData = await load("ecommerce");
const homeSizeData = await load("home-size");
const banknoteData = await load("banknotes");
const applicationData = await load("applications");
const contractData = await load("contract-months");
const recallData = await load("product-recalls");

const BLUE = "#4f9be8";
const ORANGE = "#f47230";
const INK = "#f8fafc";
const MUTED = "#a7b4c8";
const LEFT = 350;
const WIDTH = 900;
const TOP = 340;
const BOTTOM = 790;

const text = (x, y, value, size, fill = INK, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" ${extra}>${value}</text>`;
const serif = `font-family="Georgia, 'Times New Roman', serif" font-weight="700"`;

function frame(title, subtitle, legend, body) {
  const keys = legend
    .map(([label, color], i) => {
      const x = 800 + (i - (legend.length - 1) / 2) * 360;
      return `<circle cx="${x - 140}" cy="278" r="9" fill="${color}"/><text x="${x - 122}" y="286" font-size="24" fill="${MUTED}">${label}</text>`;
    })
    .join("");
  return `<!doctype html><meta charset="utf-8"><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" font-family="'Segoe UI', Inter, Arial, sans-serif">
  <defs><radialGradient id="bg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#16233b"/><stop offset="1" stop-color="#080e1a"/></radialGradient></defs>
  <rect width="1600" height="900" fill="url(#bg)"/>
  ${text(800, 130, title, 66, INK, serif)}
  ${text(800, 200, subtitle, 30, MUTED)}
  ${keys}${body}</svg></body>`;
}

function asteroidHero() {
  const year = asteroids.HEADLINE.focusYear;
  const day = (iso) => (Date.parse(iso) - Date.parse(`${year}-01-01`)) / 86_400_000;
  const dots = asteroids.FOCUS_PASSES.map((p) => {
    const x = LEFT + (day(p.date) / 365) * WIDTH;
    const y = BOTTOM - p.ld * (BOTTOM - TOP);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3 + Math.sqrt(p.sizeM) * 2.3).toFixed(1)}" fill="${p.lead < 0 ? ORANGE : BLUE}" fill-opacity="0.88" stroke="#080e1a" stroke-width="1.5"/>`;
  }).join("");
  const axes = `<line x1="${LEFT}" x2="${LEFT + WIDTH}" y1="${TOP}" y2="${TOP}" stroke="${MUTED}" stroke-width="2" stroke-dasharray="10 8"/>
    ${text(800, TOP - 12, "Moon's distance", 24, MUTED)}
    <rect x="${LEFT}" y="${BOTTOM}" width="${WIDTH}" height="10" rx="5" fill="#2f7d63"/>
    ${text(800, BOTTOM + 44, `Earth · January to December ${year}`, 24, MUTED)}`;
  return frame(
    "Closer Than the Moon",
    `${asteroids.HEADLINE.passes} known asteroid passes in ${year}, through December 22`,
    [["Seen only afterward", ORANGE], ["Seen that day or earlier", BLUE]],
    axes + dots,
  );
}

function quakeHero() {
  const { ANNUAL, HEADLINE } = quakes;
  const max = Math.max(...ANNUAL.map((y) => y.m25 / HEADLINE.early.m25));
  const x = (i) => LEFT + (i / (ANNUAL.length - 1)) * (WIDTH - 110);
  const y = (v) => BOTTOM - (v / max) * (BOTTOM - TOP);
  const line = (key, color) => `<polyline fill="none" stroke="${color}" stroke-width="7" stroke-linejoin="round" points="${ANNUAL.map((row, i) => `${x(i).toFixed(1)},${y(row[key] / HEADLINE.early[key]).toFixed(1)}`).join(" ")}"/>`;
  const last = ANNUAL.at(-1);
  const ratio = (key) => HEADLINE.recent[key] / HEADLINE.early[key];
  const end = (key, color) => text(x(ANNUAL.length - 1) + 60, y(ratio(key)) + 12, `${ratio(key).toFixed(1)}×`, 36, color, `font-weight="700"`);
  const axes = `<line x1="${LEFT}" x2="${LEFT + WIDTH}" y1="${BOTTOM}" y2="${BOTTOM}" stroke="#34435f" stroke-width="2"/>
    <line x1="${LEFT}" x2="${LEFT + WIDTH - 110}" y1="${y(1)}" y2="${y(1)}" stroke="${MUTED}" stroke-width="2" stroke-dasharray="10 8"/>
    ${text(LEFT + 30, BOTTOM + 44, ANNUAL[0].year, 24, MUTED)}${text(x(ANNUAL.length - 1), BOTTOM + 44, last.year, 24, MUTED)}
    ${text(800, BOTTOM + 44, `Labels: ${HEADLINE.recentLabel} average`, 24, MUTED)}`;
  return frame(
    "More Quakes, or Better Ears?",
    "Recorded earthquakes per year, relative to the 1973–1982 average",
    [["Magnitude 2.5 and up", BLUE], ["Magnitude 6 and up", ORANGE]],
    axes + line("m25", BLUE) + line("m6", ORANGE) + end("m25", BLUE) + end("m6", ORANGE),
  );
}

function migrationHero() {
  const { YEARS, STATES, HEADLINE } = migration;
  const values = STATES.FL.map(([inR, outR]) => inR - outR);
  const max = Math.max(...values);
  const slot = WIDTH / values.length;
  const bars = values
    .map((v, i) => {
      const height = (v / max) * (BOTTOM - TOP - 50);
      const x = LEFT + i * slot + 7;
      const isKey = v === max || i === values.length - 1;
      const label = isKey ? text(x + (slot - 14) / 2, BOTTOM - height - 14, `${Math.round(v / 1000)}k`, 34, INK, `font-weight="700"`) : "";
      return `<rect x="${x}" y="${BOTTOM - height}" width="${slot - 14}" height="${height}" rx="6" fill="${i === values.length - 1 ? ORANGE : BLUE}"/>${label}`;
    })
    .join("");
  const axes = `${text(LEFT + slot / 2 + 20, BOTTOM + 44, YEARS[0], 24, MUTED)}${text(LEFT + WIDTH - slot / 2 - 20, BOTTOM + 44, HEADLINE.latestYear, 24, MUTED)}`;
  return frame(
    "Florida’s Surge Has Cooled",
    "Net households gained from other states, by pair of tax-filing years",
    [["Earlier years", BLUE], [HEADLINE.latestYear, ORANGE]],
    bars + axes,
  );
}

function overdoseHero() {
  const { SERIES, HEADLINE } = overdose;
  const max = HEADLINE.peak.predicted;
  const x = (i) => LEFT + (i / (SERIES.length - 1)) * (WIDTH - 90);
  const y = (v) => BOTTOM - (v / max) * (BOTTOM - TOP - 30);
  const points = SERIES.map((row, i) => `${x(i).toFixed(1)},${y(row.predicted).toFixed(1)}`).join(" ");
  const mark = (row, dy, color) => {
    const i = SERIES.findIndex((s) => s.month === row.month);
    return `<circle cx="${x(i)}" cy="${y(row.predicted)}" r="9" fill="${color}"/>${text(x(i), y(row.predicted) + dy, `${Math.round(row.predicted / 1000)}k`, 34, INK, `font-weight="700"`)}`;
  };
  const body = `<line x1="${LEFT}" x2="${LEFT + WIDTH}" y1="${BOTTOM}" y2="${BOTTOM}" stroke="#34435f" stroke-width="2"/>
    <line x1="${LEFT}" x2="${LEFT + WIDTH}" y1="${y(HEADLINE.y2019.predicted)}" y2="${y(HEADLINE.y2019.predicted)}" stroke="${ORANGE}" stroke-width="3" stroke-dasharray="10 8"/>
    ${text(LEFT + 90, y(HEADLINE.y2019.predicted) - 14, "2019 level", 24, ORANGE)}
    <polyline fill="none" stroke="${BLUE}" stroke-width="8" stroke-linejoin="round" points="${points}"/>
    ${mark(HEADLINE.peak, -22, INK)}${mark(HEADLINE.latest, 56, BLUE)}
    ${text(LEFT + 30, BOTTOM + 44, SERIES[0].month.slice(0, 4), 24, MUTED)}${text(x(SERIES.length - 1), BOTTOM + 44, HEADLINE.latest.month.slice(0, 4), 24, MUTED)}`;
  return frame("Down From When?", "U.S. drug overdose deaths in the previous 12 months", [], body);
}

function tariffHero() {
  const rows = customs.MONTHS.filter((m) => m.month >= "2024-01");
  const up = Math.max(...rows.map((m) => m.gross));
  const down = Math.max(...rows.map((m) => m.refunds));
  const scale = (BOTTOM - TOP) / (up + down);
  const zero = TOP + up * scale;
  const slot = WIDTH / rows.length;
  const bars = rows
    .map((m, i) => {
      const x = (LEFT + i * slot + 2).toFixed(1);
      const w = (slot - 4).toFixed(1);
      return `<rect x="${x}" y="${zero - m.gross * scale}" width="${w}" height="${m.gross * scale}" rx="3" fill="${BLUE}"/><rect x="${x}" y="${zero + 2}" width="${w}" height="${m.refunds * scale}" rx="3" fill="${ORANGE}"/>`;
    })
    .join("");
  const body = `${bars}<line x1="${LEFT}" x2="${LEFT + WIDTH}" y1="${zero}" y2="${zero}" stroke="${MUTED}" stroke-width="2"/>
    ${text(LEFT + 36, BOTTOM + 44, "2024", 24, MUTED)}${text(LEFT + WIDTH - 40, BOTTOM + 44, "Nov 2026", 24, MUTED)}`;
  return frame("Collected, Then Returned", "U.S. customs duties by month", [["Collected", BLUE], ["Refunded", ORANGE]], body);
}

function noiseHero() {
  const rows = noise.ANNUAL;
  const max = Math.max(...rows.map((r) => r.total));
  const slot = WIDTH / rows.length;
  const bars = rows
    .map((r, i) => {
      const x = (LEFT + i * slot + 4).toFixed(1);
      const w = (slot - 8).toFixed(1);
      const h = (v) => (v / max) * (BOTTOM - TOP - 20);
      const rest = h(r.total - r.top1);
      return `<rect x="${x}" y="${BOTTOM - rest}" width="${w}" height="${rest}" rx="3" fill="${BLUE}"/><rect x="${x}" y="${BOTTOM - rest - h(r.top1) - 2}" width="${w}" height="${h(r.top1)}" rx="3" fill="${ORANGE}"/>`;
    })
    .join("");
  const body = `${bars}${text(LEFT + 30, BOTTOM + 44, rows[0].year, 24, MUTED)}${text(LEFT + WIDTH - 36, BOTTOM + 44, `${rows.at(-1).year}*`, 24, MUTED)}
    ${text(800, BOTTOM + 44, "*to early December 22", 24, MUTED)}`;
  return frame("What One Address Can Do", "New York City noise complaints per year", [["All other addresses", BLUE], ["Busiest single address", ORANGE]], body);
}

function columns(rows, parts, labels) {
  const max = Math.max(...rows.map((r) => parts.reduce((s, [key]) => s + r[key], 0)));
  const slot = WIDTH / rows.length;
  const bars = rows
    .map((r, i) => {
      let base = BOTTOM;
      return parts
        .map(([key, color]) => {
          const h = (r[key] / max) * (BOTTOM - TOP - 20);
          base -= h;
          return `<rect x="${(LEFT + i * slot + 1.5).toFixed(1)}" y="${base.toFixed(1)}" width="${(slot - 3).toFixed(1)}" height="${h.toFixed(1)}" fill="${color}"/>`;
        })
        .join("");
    })
    .join("");
  return `${bars}${text(LEFT + 30, BOTTOM + 44, labels[0], 24, MUTED)}${text(LEFT + WIDTH - 30, BOTTOM + 44, labels[1], 24, MUTED)}`;
}

function floodHero() {
  const rows = floods.ANNUAL;
  return frame("The Tide Keeps Crossing", "Average high tide flood days a year at long-record U.S. gauges", [], columns(rows, [["total", BLUE]], [rows[0].year, rows.at(-1).year]));
}

function recallHero() {
  const { HEADLINE } = recalls;
  const row = (y, label, share, color) => {
    const w = share * WIDTH;
    return `${text(800, y - 24, label, 30, MUTED)}<rect x="${LEFT}" y="${y}" width="${WIDTH}" height="96" rx="8" fill="#22304a"/><rect x="${LEFT}" y="${y}" width="${Math.max(w, 8)}" height="96" rx="8" fill="${color}"/>${text(Math.min(LEFT + w + 70, LEFT + WIDTH - 70), y + 66, `${Math.round(share * 100)}%`, 52, INK, `font-weight="700"`)}`;
  };
  const body = row(380, "Share of recall campaigns", 0.01, BLUE) + row(600, "Share of vehicles listed", HEADLINE.top1.affected / HEADLINE.affected, ORANGE);
  return frame("A Few Filings, Most of the Cars", `The largest 1% of U.S. vehicle recalls, ${recalls.FROM}–${recalls.TO}`, [], body);
}

function planetHero() {
  const rows = planets.ANNUAL.filter((r) => r.year >= 1995).map((r) => ({ ...r, rest: r.total - r.Transit }));
  return frame("Found One Way", "Confirmed exoplanets by discovery year", [["Transit method", BLUE], ["All other methods", ORANGE]], columns(rows, [["Transit", BLUE], ["rest", ORANGE]], [rows[0].year, rows.at(-1).year]));
}

function tornadoHero() {
  const rows = tornadoes.ANNUAL.map((r) => ({ year: r.year, weak: r.ef0 + r.ef1, strong: r.ef2 + r.ef3 + r.ef45 }));
  return frame("More Reports, Mostly Weak", "U.S. tornadoes a year, contiguous states", [["EF2 and stronger", ORANGE], ["EF0, EF1 and unrated", BLUE]], columns(rows, [["strong", ORANGE], ["weak", BLUE]], [rows[0].year, rows.at(-1).year]));
}

function parkHero() {
  const { CURVE, HEADLINE } = parks;
  const x = (sites) => LEFT + ((sites - 1) / (CURVE.length - 1)) * WIDTH;
  const y = (pct) => BOTTOM - (pct / 100) * (BOTTOM - TOP);
  const line = CURVE.map((c) => `${x(c.sites).toFixed(1)},${y(c.share).toFixed(1)}`).join(" ");
  const hx = x(HEADLINE.sitesForHalf);
  const body = `<polygon points="${LEFT},${BOTTOM} ${line} ${LEFT + WIDTH},${BOTTOM}" fill="${BLUE}" fill-opacity="0.18"/><polyline points="${line}" fill="none" stroke="${BLUE}" stroke-width="7"/><line x1="${hx}" y1="${y(50)}" x2="${hx}" y2="${BOTTOM}" stroke="${ORANGE}" stroke-width="3" stroke-dasharray="8 8"/><circle cx="${hx}" cy="${y(50)}" r="14" fill="${ORANGE}"/><text x="${hx + 30}" y="${y(50) + 12}" font-size="36" font-weight="700" fill="${INK}">${HEADLINE.sitesForHalf} sites, half of all visits</text>${text(LEFT + 40, BOTTOM + 44, "Busiest", 24, MUTED)}${text(LEFT + WIDTH - 90, BOTTOM + 44, `All ${HEADLINE.sites} sites`, 24, MUTED)}`;
  return frame("Where the Visits Go", `National Park Service recreation visits, ${HEADLINE.year}`, [], body);
}

function flightHero() {
  const rows = flights.HOURS.filter((h) => h.hour >= 5).map((h) => ({ hour: h.hour, late: h.latePct }));
  return frame("Later Flights, Later Arrivals", `Share of U.S. domestic flights arriving late, by departure hour, ${flights.YEAR}`, [], columns(rows, [["late", ORANGE]], ["5 a.m.", "11 p.m."]));
}

function bankHero() {
  const rows = banks.YEARS.filter((y) => y.year >= 1934).map((y) => ({ banks: y.banks }));
  return frame("Where the Banks Went", `Insured U.S. commercial banks, 1934 to ${banks.LAST_YEAR}`, [], columns(rows, [["banks", BLUE]], ["1934", String(banks.LAST_YEAR)]));
}

function nobelHero() {
  const science = ["Physics", "Chemistry", "Physiology or Medicine"];
  const rows = Array.from({ length: 13 }, (_, i) => {
    const d = 1900 + 10 * i;
    const v = nobel.AWARDS.filter((a) => a.age !== null && science.includes(a.category) && Math.floor(a.year / 10) * 10 === d).map((a) => a.age).sort((a, b) => a - b);
    return { age: v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2 };
  });
  return frame("Older at the Podium", "Median age of Nobel science laureates, by decade", [], columns(rows, [["age", ORANGE]], ["1900s", "2020s"]));
}

function lakeHero() {
  const full = lakes.LAKES.find((l) => l.id === "miHuron").years.filter((y) => y.months.every((v) => v !== null));
  // Heights above the lowest annual mean, so the swings are visible.
  const means = full.map((y) => y.months.reduce((a, b) => a + b, 0) / 12);
  const base = Math.min(...means) - 0.3;
  return frame("The Lake That Came Back", "Lake Michigan-Huron, annual level above a baseline near its lowest, 1918 to 2025", [], columns(means.map((v) => ({ level: v - base })), [["level", BLUE]], ["1918", "2025"]));
}

function hurricaneHero() {
  const rows = [6, 7, 8, 9, 10, 11].flatMap((m) =>
    [[1, 10], [11, 20], [21, 31]].map(([a, b]) => ({
      count: hurricanes.STORMS.filter((s) => s.major && Number(s.major.slice(0, 2)) === m && Number(s.major.slice(3)) >= a && Number(s.major.slice(3)) <= b).length,
    })),
  );
  return frame("Six Weeks of Fury", `Major Atlantic hurricanes by the date they reached that strength, ${hurricanes.FIRST_YEAR} to ${hurricanes.LAST_YEAR}`, [], columns(rows, [["count", ORANGE]], ["June", "November"]));
}

function rulesHero() {
  return frame("Fewer Final Rules", "Final rule documents in the Federal Register, 1995 to 2025", [], columns(federal.YEARS.map((y) => ({ rules: y.rules })), [["rules", BLUE]], ["1995", "2025"]));
}

function recallsHero() {
  return frame("Recalls Are Back Up", "U.S. consumer product recalls, 2000 to 2025", [], columns(recallData.YEARS.map((y) => ({ recalls: y.total })), [["recalls", ORANGE]], ["2000", "2025"]));
}

function contractsHero() {
  return frame("The September Rush", "Federal contract dollars by month, fiscal 2025 (October to September)", [], columns(contractData.ALL.at(-1).months.map((v) => ({ v })), [["v", BLUE]], ["Oct", "Sep"]));
}

function mailHero() {
  return frame("The Letter Recedes", "U.S. first-class mail, 1926 to 2025", [], columns(mailData.FIRST_CLASS.map((v) => ({ v: v.millions ?? 0 })), [["v", BLUE]], ["1926", "2025"]));
}

function lightningHero() {
  return frame("Lightning Deaths Collapsed", "U.S. deaths from lightning per year, 1940 to 2025", [], columns(lightningData.YEARS.map((y) => ({ v: y.lightning })), [["v", ORANGE]], ["1940", "2025"]));
}

const laserHero = () => frame("Laser Strikes Ease", "Reports of lasers aimed at aircraft, 2010 to 2025", [], columns(laserData.YEARS.filter((y) => y.year <= 2025).map((y) => ({ v: y.reports })), [["v", BLUE]], ["2010", "2025"]));
const iceHero = () => frame("Winter Ice at a Low", "Arctic sea ice winter peak above a 13 million sq km baseline, 1979 to 2026", [], columns(iceData.YEARS.map((y) => ({ v: y.max - 13 })), [["v", BLUE]], ["1979", "2026"]));
const degreeHero = () => {
  const rows = degreeData.RECENT;
  const max = Math.max(...rows.map((r) => r.computing));
  const line = (key, color) => `<polyline fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" points="${rows.map((r, i) => `${(LEFT + (i * WIDTH) / (rows.length - 1)).toFixed(1)},${(BOTTOM - (r[key] / max) * (BOTTOM - TOP - 30)).toFixed(1)}`).join(" ")}"/>`;
  const body = `${line("computing", BLUE)}${line("english", ORANGE)}${text(LEFT + 30, BOTTOM + 44, "2012", 24, MUTED)}${text(LEFT + WIDTH - 30, BOTTOM + 44, "2024", 24, MUTED)}`;
  return frame("Code Over Prose", "Bachelor\'s degrees in computing and English, 2012 to 2024", [["Computing", BLUE], ["English", ORANGE]], body);
};

const householdHero = () => frame("Smaller at Home", "Average people per U.S. household, 1940 to 2026", [], columns(householdData.AVERAGE.map((r) => ({ v: r.people })), [["v", BLUE]], ["1940", "2026"]));

const movingHero = () => frame("Staying Put", "Share of Americans who moved in a year, surveys from 1948 to 2023", [], columns(movingData.YEARS.map((r) => ({ v: r.movers / r.population })), [["v", BLUE]], ["1948", "2023"]));

const applicationHero = () => {
  const rows = applicationData.YEARS.filter((r) => r.year <= applicationData.LAST_FULL_YEAR);
  const max = Math.max(...rows.map((r) => r.all));
  const line = (key, color) => `<polyline fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" points="${rows.map((r, i) => `${(LEFT + (i * WIDTH) / (rows.length - 1)).toFixed(1)},${(BOTTOM - (r[key] / max) * (BOTTOM - TOP - 30)).toFixed(1)}`).join(" ")}"/>`;
  const body = `${line("all", BLUE)}${line("wages", ORANGE)}${text(LEFT + 30, BOTTOM + 44, "2005", 24, MUTED)}${text(LEFT + WIDTH - 30, BOTTOM + 44, "2025", 24, MUTED)}`;
  return frame("Filings Up, Payroll Plans Lag", "U.S. business applications, 2005 to 2025", [["All applications", BLUE], ["With planned wages", ORANGE]], body);
};

const banknoteHero = () => {
  const rows = banknoteData.YEARS;
  const max = Math.max(...rows.map((r) => r.count.d100));
  const line = (key, color) => `<polyline fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" points="${rows.map((r, i) => `${(LEFT + (i * WIDTH) / (rows.length - 1)).toFixed(1)},${(BOTTOM - (r.count[key] / max) * (BOTTOM - TOP - 30)).toFixed(1)}`).join(" ")}"/>`;
  const body = `${line("d100", BLUE)}${line("d1", ORANGE)}${text(LEFT + 30, BOTTOM + 44, "2005", 24, MUTED)}${text(LEFT + WIDTH - 30, BOTTOM + 44, "2025", 24, MUTED)}`;
  return frame("Hundreds Pass Ones", "Billions of U.S. notes in circulation, 2005 to 2025", [["$100 bills", BLUE], ["$1 bills", ORANGE]], body);
};

const homeSizeHero = () => {
  const rows = homeSizeData.SIZES;
  const max = Math.max(...rows.map((r) => r.median.us));
  const line = `<polyline fill="none" stroke="${BLUE}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" points="${rows.map((r, i) => `${(LEFT + (i * WIDTH) / (rows.length - 1)).toFixed(1)},${(BOTTOM - (r.median.us / max) * (BOTTOM - TOP - 30)).toFixed(1)}`).join(" ")}"/>`;
  const body = `${line}${text(LEFT + 30, BOTTOM + 44, "1973", 24, MUTED)}${text(LEFT + WIDTH - 30, BOTTOM + 44, "2025", 24, MUTED)}`;
  return frame("New Homes Are Shrinking", "Median square feet of new U.S. single-family homes, scale from zero", [["Median floor area", BLUE]], body);
};

const ecommerceHero = () => {
  const rows = ecommerceData.ADJUSTED;
  const values = rows.map((r) => r.online / r.total);
  const max = Math.max(...values);
  const line = `<polyline fill="none" stroke="${BLUE}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" points="${values.map((v, i) => `${(LEFT + (i * WIDTH) / (rows.length - 1)).toFixed(1)},${(BOTTOM - (v / max) * (BOTTOM - TOP - 30)).toFixed(1)}`).join(" ")}"/>`;
  const body = `${line}${text(LEFT + 30, BOTTOM + 44, "1999", 24, MUTED)}${text(LEFT + WIDTH - 30, BOTTOM + 44, "2026", 24, MUTED)}`;
  return frame("Shopping Moves Online", "E-commerce share of U.S. retail sales, seasonally adjusted", [["Online share", BLUE]], body);
};

const driverHero = () => {
  const rows = driverData.RATES.filter((r) => [2000, 2008, 2014, 2019, 2024].includes(r.year)).map((r) => ({ year: r.year, v: r.total["16"] }));
  const max = Math.max(...rows.map((r) => r.v));
  const step = WIDTH / rows.length;
  const body = rows.map((r, i) => {
    const h = (r.v / max) * (BOTTOM - TOP - 70);
    const x = LEFT + i * step + step * 0.18;
    return `<rect x="${x}" y="${BOTTOM - h}" width="${step * 0.64}" height="${h}" rx="8" fill="${BLUE}"/>${text(x + step * 0.32, BOTTOM - h - 18, `${Math.round(r.v)}%`, 34)}${text(x + step * 0.32, BOTTOM + 44, String(r.year), 24, MUTED)}`;
  }).join("");
  return frame("Keys Come Later", "Share of U.S. 16-year-olds with a driver's license, selected years", [["Licensed at 16", BLUE]], body);
};

const pilotHero = () => {
  const rows = pilotData.HELD.map((r) => ({ year: r.year, others: r.all - r.student, students: r.student }));
  const max = Math.max(...rows.map((r) => r.others + r.students));
  const step = WIDTH / rows.length;
  const body = rows.map((r, i) => {
    const h = (v) => (v / max) * (BOTTOM - TOP - 20);
    const x = LEFT + i * step + step * 0.15;
    return `<rect x="${x}" y="${BOTTOM - h(r.others)}" width="${step * 0.7}" height="${h(r.others)}" fill="${BLUE}"/><rect x="${x}" y="${BOTTOM - h(r.others) - h(r.students) - 3}" width="${step * 0.7}" height="${h(r.students)}" fill="${ORANGE}"/>`;
  }).join("") + text(LEFT + 36, BOTTOM + 44, String(rows[0].year), 24, MUTED) + text(LEFT + WIDTH - 36, BOTTOM + 44, String(rows.at(-1).year), 24, MUTED);
  return frame("Students Lift the Count", "U.S. pilot certificate holders, 2016 to 2025", [["All other pilots", BLUE], ["Student pilots", ORANGE]], body);
};

const beerHero = () => {
  const rows = beerData.PER_PERSON.filter((r) => r.year >= 1977);
  const x = (i) => LEFT + (i / (rows.length - 1)) * WIDTH;
  const y = (v) => BOTTOM - (v / 1.5) * (BOTTOM - TOP - 20);
  const line = (key, color) => `<polyline points="${rows.map((r, i) => `${x(i)},${y(r[key])}`).join(" ")}" fill="none" stroke="${color}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`;
  const body = line("beer", BLUE) + line("spirits", ORANGE) + text(LEFT + 36, BOTTOM + 44, String(rows[0].year), 24, MUTED) + text(LEFT + WIDTH - 36, BOTTOM + 44, String(rows.at(-1).year), 24, MUTED);
  return frame("Beer or Spirits?", "Pure alcohol per person, fixed drink strengths", [["Beer", BLUE], ["Spirits", ORANGE]], body);
};

const bankruptcyHero = () => {
  const rows = bankruptcyData.YEARLY;
  const max = Math.max(...rows.map((r) => r.all));
  const step = WIDTH / rows.length;
  const body = rows.map((r, i) => {
    const h = (r.all / max) * (BOTTOM - TOP - 20);
    return `<rect x="${LEFT + i * step + step * 0.15}" y="${BOTTOM - h}" width="${step * 0.7}" height="${h}" fill="${i === rows.length - 1 ? ORANGE : BLUE}"/>`;
  }).join("") + text(LEFT + 36, BOTTOM + 44, String(rows[0].year), 24, MUTED) + text(LEFT + WIDTH - 36, BOTTOM + 44, String(rows.at(-1).year), 24, MUTED);
  return frame("Who Is Filing?", "U.S. bankruptcy cases, years to September 30", [["Earlier years", BLUE], [String(rows.at(-1).year), ORANGE]], body);
};

const heatingHero = () => {
  const rows = heatingData.SYSTEM.us.filter((r) => r.year >= 1978);
  const x = (i) => LEFT + (i / (rows.length - 1)) * WIDTH;
  const y = (v) => BOTTOM - (v / 80) * (BOTTOM - TOP - 20);
  const line = (key, color) => `<polyline points="${rows.map((r, i) => `${x(i)},${y(r[key])}`).join(" ")}" fill="none" stroke="${color}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`;
  const body = line("furnace", ORANGE) + line("heatPump", BLUE) + text(LEFT + 36, BOTTOM + 44, String(rows[0].year), 24, MUTED) + text(LEFT + WIDTH - 36, BOTTOM + 44, String(rows.at(-1).year), 24, MUTED);
  return frame("Heat Pumps Close the Gap", "Share of new U.S. single-family houses, 1978 to 2025", [["Heat pump", BLUE], ["Forced-air furnace", ORANGE]], body);
};

const droughtHero = () => {
  const rows = droughtData.WEEKS;
  const x = (i) => LEFT + (i / (rows.length - 1)) * WIDTH;
  const y = (v) => BOTTOM - (v / 70) * (BOTTOM - TOP - 20);
  const area = (key, color) => `<polygon points="${LEFT},${BOTTOM} ${rows.map((r, i) => `${x(i)},${y(r[key])}`).join(" ")} ${LEFT + WIDTH},${BOTTOM}" fill="${color}"/>`;
  const body = area("d1", ORANGE) + area("d3", BLUE) + text(LEFT + 36, BOTTOM + 44, "2000", 24, MUTED) + text(LEFT + WIDTH - 36, BOTTOM + 44, "2026", 24, MUTED);
  return frame("2026: Half the Lower 48 in Drought", "Share of area by week, lower 48 states, 2000 to mid-December 2026", [["Moderate or worse", ORANGE], ["Extreme or worse", BLUE]], body);
};

const wildfireHero = () => {
  const now = wildfireData.TO_DATE.at(-1);
  const rows = [...wildfireData.ANNUAL.filter((r) => r.year >= 1985), now];
  const max = Math.max(...rows.map((r) => r.acres));
  const slot = WIDTH / rows.length;
  const bars = rows.map((r, i) => {
    const h = (r.acres / max) * (BOTTOM - TOP - 20);
    return `<rect x="${LEFT + i * slot + 2}" y="${BOTTOM - h}" width="${slot - 4}" height="${h}" fill="${r === now ? ORANGE : BLUE}"/>`;
  }).join("");
  const body = bars + text(LEFT + 36, BOTTOM + 44, "1985", 24, MUTED) + text(LEFT + WIDTH - 36, BOTTOM + 44, "2026", 24, MUTED);
  return frame("9.5 Million Acres Burned", "U.S. wildfire acres by year; 2026 through December 11", [["Full years", BLUE], ["2026 to date", ORANGE]], body);
};

const interestHero = () => {
  const rows = interestData.YEARS;
  const max = Math.max(...rows.map((r) => r.publicInterest));
  const slot = WIDTH / rows.length;
  const bars = rows.map((r, i) => {
    const h = (r.publicInterest / max) * (BOTTOM - TOP - 20);
    return `<rect x="${LEFT + i * slot + 5}" y="${BOTTOM - h}" width="${slot - 10}" height="${h}" fill="${r === rows.at(-1) ? ORANGE : BLUE}"/>`;
  }).join("");
  const body = bars + text(LEFT + 36, BOTTOM + 44, "2011", 24, MUTED) + text(LEFT + WIDTH - 36, BOTTOM + 44, "2026", 24, MUTED);
  return frame("Debt Interest Tops $1 Trillion", "Interest on publicly issued U.S. debt by fiscal year", [["Earlier years", BLUE], ["Fiscal 2026", ORANGE]], body);
};

const co2Hero = () => {
  const rows = co2Data.MONTHLY;
  const x = (i) => LEFT + (i / (rows.length - 1)) * WIDTH;
  const y = (v) => BOTTOM - ((v - 310) / 125) * (BOTTOM - TOP - 20);
  const line = (key, color, w) => `<polyline points="${rows.map((r, i) => `${x(i)},${y(r[key])}`).join(" ")}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const body = line("ppm", ORANGE, 3) + line("trend", BLUE, 6) + text(LEFT + 36, BOTTOM + 44, "1958", 24, MUTED) + text(LEFT + WIDTH - 36, BOTTOM + 44, "2026", 24, MUTED);
  return frame("Carbon Dioxide Is Speeding Up", "Mauna Loa monthly carbon dioxide, parts per million, 1958 to November 2026", [["Monthly", ORANGE], ["Season removed", BLUE]], body);
};

const populationHero = () => {
  const rows = populationData.US;
  const max = Math.max(...rows.map((r) => Math.max(r.natural, r.international)));
  const zero = BOTTOM - 24;
  const scale = (zero - TOP - 10) / max;
  const slot = WIDTH / rows.length;
  const bar = (i, k, v, color) => `<rect x="${LEFT + i * slot + 22 + k * ((slot - 44) / 2)}" y="${v >= 0 ? zero - v * scale : zero}" width="${(slot - 44) / 2 - 4}" height="${Math.max(Math.abs(v) * scale, 3)}" fill="${color}"/>`;
  const body = rows.map((r, i) => bar(i, 0, r.natural, BLUE) + bar(i, 1, r.international, ORANGE) + text(LEFT + i * slot + slot / 2, BOTTOM + 44, String(r.year), 24, MUTED)).join("") + `<line x1="${LEFT}" y1="${zero}" x2="${LEFT + WIDTH}" y2="${zero}" stroke="${MUTED}" stroke-width="2"/>`;
  return frame("U.S. Growth Hits a Record Low", "Population change by source, years to July 1", [["Births minus deaths", BLUE], ["Net international migration", ORANGE]], body);
};

const saltLakeHero = () => {
  const rows = saltLakeData.ANNUAL;
  const [first, last] = [rows[0].year, rows.at(-1).year];
  const x = (year) => LEFT + ((year - first) / (last - first)) * WIDTH;
  const y = (v) => BOTTOM - ((v - 4186) / 28) * (BOTTOM - TOP - 20);
  const line = (key, color) => `<polyline points="${rows.map((r) => `${x(r.year)},${y(r[key])}`).join(" ")}" fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round"/>`;
  const healthy = `<line x1="${LEFT}" y1="${y(saltLakeData.PLAN.healthyLow)}" x2="${LEFT + WIDTH}" y2="${y(saltLakeData.PLAN.healthyLow)}" stroke="${MUTED}" stroke-width="2" stroke-dasharray="10 10"/>`;
  const body = healthy + line("high", BLUE) + line("low", ORANGE) + text(LEFT + 36, BOTTOM + 44, String(first), 24, MUTED) + text(LEFT + WIDTH - 36, BOTTOM + 44, String(last), 24, MUTED);
  return frame("Great Salt Lake Near Its Record Low", "Water level each year, feet above sea level; dashed line is the healthy minimum", [["Highest", BLUE], ["Lowest", ORANGE]], body);
};

const screeningsHero = () => {
  const last = screeningsData.DAYS.at(-1)[0];
  const sum = (y, m) => screeningsData.DAYS.filter(([d]) => d.startsWith(`${y}-${m}`) && d.slice(5) <= last.slice(5)).reduce((s, [, v]) => s + v, 0);
  const months = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
  const rows = months.map((m) => 100 * (sum(2026, m) / sum(2025, m) - 1));
  const zero = TOP + 130;
  const slot = WIDTH / 12;
  const scale = (BOTTOM - zero - 10) / 5;
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const bars = rows.map((v, i) => `<rect x="${LEFT + i * slot + 10}" y="${v >= 0 ? zero - v * scale : zero}" width="${slot - 20}" height="${Math.max(Math.abs(v) * scale, 3)}" fill="${v < 0 ? ORANGE : BLUE}"/>` + text(LEFT + i * slot + slot / 2, BOTTOM + 44, names[i], 24, MUTED)).join("");
  const body = bars + `<line x1="${LEFT}" y1="${zero}" x2="${LEFT + WIDTH}" y2="${zero}" stroke="${MUTED}" stroke-width="2"/>`;
  return frame("Airport Screenings Slip in 2026", "Change from the same dates of 2025, by month; December to the 22nd", [["Up", BLUE], ["Down", ORANGE]], body);
};

const refundsHero = () => {
  const price = new Map(refundsData.PRICES);
  const rows = refundsData.WEEKS.filter((w) => w.season === "autumn");
  const last = rows.at(-1);
  const years = Array.from({ length: last.year - rows[0].year + 1 }, (_, i) => rows[0].year + i);
  const x = (year) => LEFT + ((year - years[0]) / (years.length - 1)) * WIDTH;
  const y = (v) => BOTTOM - ((v - 2000) / 2100) * (BOTTOM - TOP);
  const line = (value, color) => `<polyline fill="none" stroke="${color}" stroke-width="7" points="${rows.map((w) => `${x(w.year)},${y(value(w))}`).join(" ")}"/>`;
  const body =
    line((w) => (w.average * price.get(last.year)) / price.get(w.year), ORANGE) +
    line((w) => w.average, BLUE) +
    years.filter((yr) => yr % 2 === 0).map((yr) => text(x(yr), BOTTOM + 44, String(yr), 24, MUTED)).join("");
  return frame("Tax Refunds Jumped in 2026", "Average federal refund, autumn of each year (none for 2017)", [["As paid", BLUE], [`In ${last.year} dollars`, ORANGE]], body);
};

const corporateTaxHero = () => {
  const rows = corpData.YEARS;
  const slot = WIDTH / rows.length;
  const top = 600;
  const bars = rows.map((r, i) => {
    const h = (r.net / top) * (BOTTOM - TOP);
    const x = LEFT + i * slot + 10;
    const marked = r.fy >= 2025;
    const label = marked ? text(x + (slot - 20) / 2, BOTTOM - h - 14, `$${Math.round(r.net)}B`, 28, "#ffffff") : "";
    return `<rect x="${x}" y="${BOTTOM - h}" width="${slot - 20}" height="${h}" fill="${r.fy === 2026 ? ORANGE : BLUE}"/>${label}`;
  }).join("");
  const labels = rows.map((r, i) => text(LEFT + i * slot + slot / 2, BOTTOM + 44, String(r.fy), 24, MUTED)).join("");
  return frame("Corporate Tax Receipts Fell", "Federal corporate income tax after refunds, by fiscal year", [["2015–2025", BLUE], ["2026", ORANGE]], bars + labels);
};

const wealthHero = () => {
  const q = wealthData.QUARTERS.at(-1);
  // Two bars on the same groups: how many households, and how much of the wealth.
  const groups = [
    { name: "Top 10%", households: 10, wealth: q.wealth[0] + q.wealth[1], color: ORANGE },
    { name: "Next 40%", households: 40, wealth: q.wealth[2], color: BLUE },
    { name: "Bottom 50%", households: 50, wealth: q.wealth[3], color: MUTED },
  ];
  const height = 120;
  const bar = (key, y, title) => {
    let x = LEFT;
    const parts = groups.map((g) => {
      const w = (g[key] / 100) * WIDTH;
      const label = w > 60 ? text(x + w / 2, y + height / 2 + 12, `${Math.round(g[key])}%`, w > 150 ? 40 : 30, "#ffffff") : "";
      const out = `<rect x="${x}" y="${y}" width="${w - 4}" height="${height}" fill="${g.color}"/>${label}`;
      x += w;
      return out;
    }).join("");
    return text(LEFT + WIDTH / 2, y - 22, title, 30, MUTED) + parts;
  };
  const body = bar("households", TOP + 50, "Share of households") + bar("wealth", TOP + 270, "Share of net worth");
  return frame("Two-Thirds for the Top Tenth", "U.S. household wealth by group, third quarter of 2026", groups.map((g) => [g.name, g.color]), body);
};

const campaignHero = () => {
  const rows = campaignData.CYCLES;
  const slot = WIDTH / rows.length;
  const top = 2800;
  const bars = rows.map((r, i) => {
    const x = LEFT + i * slot + 8;
    const all = (r.receipts / r.price / top) * (BOTTOM - TOP);
    const own = (r.own / r.price / top) * (BOTTOM - TOP);
    const label = i % 2 === 0 ? text(LEFT + i * slot + slot / 2, BOTTOM + 44, String(r.year), 24, MUTED) : "";
    return `<rect x="${x}" y="${BOTTOM - all}" width="${slot - 16}" height="${all - own}" fill="${BLUE}"/><rect x="${x}" y="${BOTTOM - all + (all - own)}" width="${slot - 16}" height="${own}" fill="${ORANGE}"/>${label}`;
  }).join("");
  return frame("More of It Their Own", "Money reported by House candidates per election cycle, adjusted for inflation", [["All other receipts", BLUE], ["Candidates' own", ORANGE]], bars);
};

const ordersHero = () => {
  const rows = ordersData.CURVE;
  const now = ordersData.TERMS.at(-1);
  const x = (day) => LEFT + (day / 1462) * (WIDTH - 150);
  const y = (n) => BOTTOM - (n / 320) * (BOTTOM - TOP);
  const lines = ordersData.TERMS.map((t) => {
    const points = rows.filter((r) => r[`t${t.start}`] !== undefined).map((r) => `${x(r.day)},${y(r[`t${t.start}`])}`).join(" ");
    const current = t === now;
    return `<polyline points="${points}" fill="none" stroke="${current ? ORANGE : BLUE}" stroke-width="${current ? 8 : 3}" opacity="${current ? 1 : 0.6}"/>`;
  }).join("");
  const end = text(x(ordersData.WINDOW_DAYS) + 62, y(now.total) + 10, String(now.total), 36, ORANGE);
  const years = [1, 2, 3, 4].map((n) => text(x(n * 365 - 182), BOTTOM + 44, `Year ${n}`, 24, MUTED)).join("");
  return frame("A Fast Start, Then a Slowdown", "Executive orders signed, running total by day of each presidential term since 1997", [["Term that began in 2025", ORANGE], ["Earlier terms", BLUE]], lines + end + years);
};

const bondHero = () => {
  const rows = bondData.MONTHS.slice(-24);
  const slot = WIDTH / rows.length;
  const max = Math.max(...rows.map((r) => r.i));
  const bars = rows.map((r, i) => {
    const h = (r.i / max) * (BOTTOM - TOP - 50);
    const latest = i === rows.length - 1;
    const tag = latest ? text(LEFT + i * slot + slot / 2 - 20, BOTTOM - h - 16, `$${Math.round(r.i / 1e6)}M`, 34, ORANGE) : "";
    return `<rect x="${LEFT + i * slot + 5}" y="${BOTTOM - h}" width="${slot - 10}" height="${h}" fill="${latest ? ORANGE : BLUE}"/>${tag}`;
  }).join("");
  const ends = text(LEFT + 40, BOTTOM + 44, rows[0].month.slice(0, 4), 24, MUTED) + text(LEFT + WIDTH - 40, BOTTOM + 44, "Nov 2026", 24, MUTED);
  return frame("I Bonds Jump in November", "Monthly I bond purchases through TreasuryDirect, last 24 months", [["Earlier months", BLUE], ["November 2026", ORANGE]], bars + ends);
};

const gamblingHero = () => {
  const rows = gamblingData.ANNUAL.filter((r) => Number(r.period) >= 1990);
  const slot = WIDTH / rows.length;
  const share = (r) => (100 * r.total) / r.pce;
  const max = Math.max(...rows.map(share));
  const bars = rows.map((r, i) => {
    const h = (share(r) / max) * (BOTTOM - TOP - 50);
    const marked = share(r) === max || i === rows.length - 1;
    const tag = marked ? text(LEFT + i * slot + slot / 2, BOTTOM - h - 16, `${share(r).toFixed(2)}%`, 30, ORANGE) : "";
    return `<rect x="${LEFT + i * slot + 3}" y="${BOTTOM - h}" width="${slot - 6}" height="${h}" fill="${marked ? ORANGE : BLUE}"/>${tag}`;
  }).join("");
  const ends = text(LEFT + 30, BOTTOM + 44, rows[0].period, 24, MUTED) + text(LEFT + WIDTH - 30, BOTTOM + 44, rows.at(-1).period, 24, MUTED);
  return frame("Gambling's Share of Spending", "Gambling as a percent of U.S. consumer spending, net of winnings", [["Other years", BLUE], ["2006 peak and latest", ORANGE]], bars + ends);
};

const auditHero = () => {
  const rows = auditData.YEARS.filter((r) => r.year <= 2021);
  const slot = WIDTH / rows.length;
  const rate = (r) => (100 * r.classes.all.examined) / r.classes.all.filed;
  const max = Math.max(...rows.map(rate));
  const bars = rows.map((r, i) => {
    const h = (rate(r) / max) * (BOTTOM - TOP - 50);
    const marked = r.year === 2010 || r.year === 2019;
    const tag = marked ? text(LEFT + i * slot + slot / 2, BOTTOM - h - 16, `${rate(r).toFixed(2)}%`, 32, ORANGE) : "";
    return `<rect x="${LEFT + i * slot + 7}" y="${BOTTOM - h}" width="${slot - 14}" height="${h}" fill="${marked ? ORANGE : BLUE}"/>${tag}`;
  }).join("");
  const ends = text(LEFT + 36, BOTTOM + 44, rows[0].year, 24, MUTED) + text(LEFT + WIDTH - 36, BOTTOM + 44, rows.at(-1).year, 24, MUTED);
  return frame("IRS Audit Rates Fell", "Share of individual returns examined, by tax year", [["Other years", BLUE], ["2010 and 2019", ORANGE]], bars + ends);
};

const droneHero = () => {
  const rows = droneData.MONTHS.slice(-24);
  const slot = WIDTH / rows.length;
  const max = Math.max(...rows.map((r) => r.count));
  const bars = rows.map((r, i) => {
    const h = (r.count / max) * (BOTTOM - TOP - 50);
    const latest = i >= rows.length - 12;
    const tag = r.count === max ? text(LEFT + i * slot + slot / 2, BOTTOM - h - 16, `${r.count}`, 32, ORANGE) : "";
    return `<rect x="${LEFT + i * slot + 5}" y="${BOTTOM - h}" width="${slot - 10}" height="${h}" fill="${latest ? ORANGE : BLUE}"/>${tag}`;
  }).join("");
  const ends = text(LEFT + 50, BOTTOM + 44, "Oct 2024", 24, MUTED) + text(LEFT + WIDTH - 50, BOTTOM + 44, "Sep 2026", 24, MUTED);
  return frame("Drone Sighting Reports", "Reports published by the FAA each month", [["Fiscal 2025", BLUE], ["Fiscal 2026", ORANGE]], bars + ends);
};

const HEROES = {
  "global-systems-drone-sighting-reports-fell-in-fiscal-2026": droneHero,
  "economics-irs-audit-rate-fell-from-1-in-100-to-1-in-300": auditHero,
  "economics-gambling-share-of-consumer-spending-below-2006-peak": gamblingHero,
  "finance-i-bond-sales-jumped-sevenfold-in-november-2026": bondHero,
  "politics-executive-orders-slowed-sharply-in-2026": ordersHero,
  "politics-candidates-own-money-hit-a-high-in-2026-house-races": campaignHero,
  "economics-richest-10-percent-hold-two-thirds-of-us-household-wealth": wealthHero,
  "finance-corporate-tax-receipts-fell-16-percent-in-fiscal-2026": corporateTaxHero,
  "finance-average-tax-refund-rose-in-2026-still-buys-less-than-2015": refundsHero,
  "economics-us-airport-screenings-fell-in-2026-first-drop-since-2020": screeningsHero,
  "global-systems-great-salt-lake-fell-within-a-foot-of-record-low-in-2026": saltLakeHero,
  "economics-us-population-grew-record-low-as-net-migration-turned-negative": populationHero,
  "global-systems-carbon-dioxide-rising-nearly-three-times-as-fast-as-1960s": co2Hero,
  "finance-interest-on-us-debt-topped-one-trillion-in-fiscal-2026": interestHero,
  "global-systems-wildfires-burned-9-5-million-acres-in-2026": wildfireHero,
  "food-agriculture-drought-covered-half-the-lower-48-in-2026": droughtHero,
  "energy-heat-pumps-nearly-catch-furnaces-in-new-us-houses": heatingHero,
  "finance-business-bankruptcies-above-2019-personal-filings-are-not": bankruptcyHero,
  "food-agriculture-did-spirits-pass-beer-depends-on-assumed-strength": beerHero,
  "transport-logistics-student-certificates-drive-us-pilot-growth": pilotHero,
  "transport-logistics-fewer-16-year-olds-hold-drivers-licenses": driverHero,
  "economics-online-share-of-us-retail-sales": ecommerceHero,
  "real-estate-new-homes-are-smaller-than-in-2015": homeSizeHero,
  "finance-more-100-dollar-bills-than-1-dollar-bills": banknoteHero,
  "economics-record-business-applications-fewer-planned-wages": applicationHero,
  "economics-americans-moving-rate-record-low": movingHero,
  "economics-average-us-household-smallest-since-1940": householdHero,
  "transport-logistics-laser-strikes-on-aircraft-fall-from-peak": laserHero,
  "global-systems-arctic-winter-sea-ice-ties-record-low": iceHero,
  "labor-skills-computing-degrees-more-than-doubled": degreeHero,
  "global-systems-us-lightning-deaths-down-since-1940": lightningHero,
  "transport-logistics-first-class-mail-lowest-since-1960s": mailHero,
  "economics-federal-contract-spending-september-rush": contractsHero,
  "industry-consumer-product-recalls-most-since-2007": recallsHero,
  "politics-federal-final-rules-fewest-since-1995": rulesHero,
  "global-systems-major-atlantic-hurricanes-cluster-in-six-weeks": hurricaneHero,
  "global-systems-lake-michigan-huron-record-low-to-near-record-high": lakeHero,
  "global-systems-nobel-science-laureates-are-older": nobelHero,
  "economics-us-commercial-banks-fell-mostly-through-mergers": bankHero,
  "transport-logistics-us-flight-delays-by-departure-hour-2025": flightHero,
  "global-systems-us-tornado-reports-doubled-weak-ratings": tornadoHero,
  "economics-national-park-visits-half-at-few-sites": parkHero,
  "global-systems-high-tide-flood-days-us-tide-gauges": floodHero,
  "transport-logistics-vehicle-recalls-one-percent-of-campaigns": recallHero,
  "technology-how-exoplanets-were-found": planetHero,
  "health-economics-us-overdose-deaths-below-2019": overdoseHero,
  "economics-us-tariff-collections-and-refunds-2025-2026": tariffHero,
  "real-estate-new-york-noise-complaints-one-address": noiseHero,
  "technology-asteroids-closer-than-the-moon": asteroidHero,
  "global-systems-are-earthquakes-getting-more-frequent": quakeHero,
  "economics-irs-state-income-migration-2011-2024": migrationHero,
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
for (const [name, render] of Object.entries(HEROES)) {
  await page.setContent(render());
  const file = path.join(REPO_ROOT, "public/images", `${name}-hero.png`);
  await page.screenshot({ path: file });
  console.log(path.relative(REPO_ROOT, file), fs.statSync(file).size);
}
await browser.close();
