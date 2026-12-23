import type { Post } from "@/types/post";
import { ANNUAL, BANDS, COMPONENTS, FROM, HEADLINE, LARGEST, MAKERS_BY_AFFECTED, MAKERS_BY_CAMPAIGNS, TO, TYPES } from "../vehicle-recalls.data";
import { claim, mdTable, monthDay, num, share } from "./util";

const millions = (v: number) => `${(v / 1e6).toFixed(1)} million`;
const titleCase = (text: string) => text.charAt(0) + text.slice(1).toLowerCase();
const maker = (name: string) => name.replace(/ \(.*\)$/, "").replace(/,? (LLC|Inc\.?|Corporation|Company)$/i, "");
const { campaigns, affected, median, top1, top10, small } = HEADLINE;
const bigBands = BANDS.slice(-2);
const bigCampaigns = bigBands.reduce((s, b) => s + b.campaigns, 0);
const bigAffected = bigBands.reduce((s, b) => s + b.affected, 0);
const inWindow = ANNUAL.filter((a) => a.year >= FROM && a.year <= TO);
const low = inWindow.reduce((a, b) => (b.affected < a.affected ? b : a));
const high = inWindow.reduce((a, b) => (b.affected > a.affected ? b : a));
const fewest = inWindow.reduce((a, b) => (b.campaigns < a.campaigns ? b : a));
const airBags = COMPONENTS.find((c) => c.name === "AIR BAGS")!;
const largestAirBags = LARGEST.filter((c) => c.component === "AIR BAGS").length;

claim(campaigns / 100 < top1.campaigns + 1 && top1.affected / affected > 0.39 && top1.affected / affected < 0.42, "top 1% hold about 40%");
claim(top10.affected / affected > 0.9, "top 10% hold more than 90%");
claim(small / campaigns > 0.55, "most campaigns are under 1,000 vehicles");
claim(COMPONENTS[0].name === "AIR BAGS", "air bags lead components");
claim(high.year === 2016 && high.affected / low.affected > 1.6, "2016 was the largest year");
claim(MAKERS_BY_CAMPAIGNS[0].name === MAKERS_BY_AFFECTED[0].name, "one maker leads both rankings");
claim(HEADLINE.parkInWindow > 0 && HEADLINE.stopInWindow > 0, "advisories exist in the window");

const bandTable = mdTable(
  ["Vehicles in the campaign", "Campaigns", "Vehicles covered"],
  BANDS.map((b) => [b.label, num(b.campaigns), num(b.affected)]),
);
const largestTable = mdTable(
  ["Year", "Manufacturer", "Component", "Vehicles", "NHTSA number"],
  LARGEST.slice(0, 8).map((c) => [c.year, maker(c.maker), titleCase(c.component), millions(c.affected), c.id]),
);
const componentTable = mdTable(
  ["Component as filed", "Campaigns", "Vehicles"],
  COMPONENTS.slice(0, 6).map((c) => [titleCase(c.name), num(c.campaigns), millions(c.affected)]),
);
const makerTable = mdTable(
  ["Manufacturer", "Campaigns", "Vehicles"],
  MAKERS_BY_AFFECTED.slice(0, 8).map((m) => [maker(m.name), num(m.campaigns), millions(m.affected)]),
);
const yearTable = mdTable(
  ["Year", "Vehicle campaigns", "Vehicles covered", "In the ten largest"],
  inWindow.map((a) => [a.year, num(a.campaigns), millions(a.affected), millions(a.top10)]),
);

const content = `
From ${FROM} through ${TO}, manufacturers filed ${num(campaigns)} vehicle recall campaigns with the National Highway Traffic Safety Administration (NHTSA). Together they list ${millions(affected)} potentially affected vehicles. The largest 1% of campaigns, ${num(top1.campaigns)} of them, account for ${share(top1.affected, affected)}% of that total.

## What a campaign and a vehicle count are

A recall campaign is one filing about one safety defect or one failure to meet a federal standard. Each carries a figure for the number of products "potentially affected". That is not the number found faulty, and it is not the number repaired.

One vehicle can also be covered by several campaigns. The totals here are therefore recall notices counted per vehicle, not a count of distinct cars on the road.

## Most recalls are small

The median vehicle campaign covered ${num(median)} vehicles. ${num(small)} of the ${num(campaigns)} campaigns covered fewer than 1,000.

${bandTable}

At the other end, ${num(bigCampaigns)} campaigns each covered 100,000 vehicles or more. Together they account for ${share(bigAffected, affected)}% of all the vehicles listed. The largest tenth of campaigns accounts for ${share(top10.affected, affected)}%.

This is why a count of recalls says little about how many owners are affected. A thousand small campaigns can cover fewer vehicles than one large one.

## The biggest filings

${largestTable}

${largestAirBags} of the ten largest campaigns in the period concern air bags. The NHTSA number in the last column can be searched on the agency's recall site for the defect, the remedy and the models involved.

## Which parts

${componentTable}

Air bags lead by vehicles covered, with ${millions(airBags.affected)} across ${num(airBags.campaigns)} campaigns. The component is the category entered on the filing, so related faults can appear under different headings.

"Back over prevention" refers to the systems that let a driver see behind the vehicle, including rearview cameras.

## Which manufacturers

${makerTable}

${maker(MAKERS_BY_AFFECTED[0].name)} leads both by campaigns and by vehicles covered in this period. A longer list is not, by itself, proof of worse vehicles. A manufacturer that sells more vehicles, keeps models in service longer or files recalls for narrow problems sooner will show more. The data here include no sales figures, so they cannot produce a rate per vehicle sold.

## Year to year

${yearTable}

The number of campaigns moves within a fairly narrow range; the fewest in the period was ${num(fewest.campaigns)}, in ${fewest.year}. Vehicle totals swing more, from ${millions(low.affected)} in ${low.year} to ${millions(high.affected)} in ${high.year}, because a handful of very large filings decides them. The ten largest campaigns in a year often supply a big share of that year's total.

## The urgent warnings

Some recalls carry an advisory. "Do not drive" tells owners to stop using the vehicle until it is fixed. "Park outside" warns that the vehicle can catch fire and should be kept away from buildings. From ${FROM} through ${TO}, ${num(HEADLINE.stopInWindow)} vehicle campaigns carried the first and ${num(HEADLINE.parkInWindow)} the second.

The flags do not reach far back. The earliest "do not drive" entry in the file is dated ${monthDay(HEADLINE.firstStopFlag)}, ${HEADLINE.firstStopFlag.slice(0, 4)}, and the earliest "park outside" entry ${monthDay(HEADLINE.firstParkFlag)}, ${HEADLINE.firstParkFlag.slice(0, 4)}. An older recall without a flag should not be read as judged safe to drive.

## Not only vehicles

The same file covers other products. In the same period it lists ${TYPES.filter((t) => t.name !== "Vehicle").map((t) => `${num(t.campaigns)} ${t.name.toLowerCase()} campaigns`).join(", ")}. Those are left out of the vehicle figures above.

## What these figures cannot tell us

This article does not analyze repairs, although the dataset reports a completion rate for most of these campaigns. The figures here do not say how many crashes or injuries a defect caused, or whether one manufacturer is safer than another. A large recall can mean a serious fault, a cautious decision to include every vehicle that used a part, or both. Figures on a filing can also be revised.

## What an owner can do

The count that matters to one person is the count for one vehicle. NHTSA's recall site lets an owner search by vehicle identification number for open recalls, which is more useful than any total here.

## How this was built

A script downloads every record in the recall dataset on the Department of Transportation's open data portal and groups the vehicle campaigns by size, year, component and manufacturer. The article's figures and charts are generated from that file, retrieved on December 23, 2026. The latest filing in it was received on ${monthDay(HEADLINE.latestDate)}, 2026.

Sources:
[NHTSA-Recalls]: U.S. Department of Transportation — NHTSA Recalls Data https://data.transportation.gov/d/6axg-epim
`.trim();

export const post: Post = {
  id: "l2-vehicle-recall-concentration",
  slug: "vehicle-recalls-one-percent-of-campaigns",
  title: "1% of Vehicle Recalls Account for 40% of Vehicles Listed",
  excerpt: `Of ${num(campaigns)} U.S. vehicle recall campaigns filed from ${FROM} to ${TO}, the median covered ${num(median)} vehicles. A few very large ones make up most of the total.`,
  content,
  category: "Transport & Logistics",
  themeId: "measurement-science",
  imageUrl: "/images/transport-logistics-vehicle-recalls-one-percent-of-campaigns-hero.png",
  imageAlt: "Share of U.S. vehicle recall campaigns compared with the share of vehicles they cover",
  publishedAt: "2026-12-23",
  visualization: "l2-vehicle-recalls",
  format: "data-story",
  tags: ["recalls", "NHTSA", "vehicles", "safety", "air bags"],
  keyPoints: [
    `The largest 1% of campaigns cover ${share(top1.affected, affected)}% of vehicles listed, ${FROM}–${TO}.`,
    `The median vehicle recall covered ${num(median)} vehicles.`,
    `Air bags lead all components by vehicles covered.`,
    "Totals count recall notices per vehicle, not distinct vehicles.",
  ],
};
