import type { Post } from "@/types/post";
import { APARTMENT_SYSTEM, APARTMENTS, FUEL, RETRIEVED, SYSTEM, WITHIN } from "../heating.data";
import type { Region } from "../heating.data";
import { claim, mdTable } from "./util";

const sys = (region: Region, year: number) => SYSTEM[region].find((r) => r.year === year)!;
const fuel = (region: Region, year: number) => FUEL[region].find((r) => r.year === year)!;
const apt = (region: Region, year: number) => APARTMENTS[region].find((r) => r.year === year)!;
const last = SYSTEM.us[SYSTEM.us.length - 1];
const lastFuel = fuel("us", last.year);
const electricLed = FUEL.us.filter((r) => r.electricity! > r.gas!).map((r) => r.year);
const recentRun = electricLed.filter((y) => y > 2000);
const earlierEnd = Math.max(...electricLed.filter((y) => y < 2000));
const aptSys = (region: Region) => APARTMENT_SYSTEM[region].find((r) => r.year === last.year)!;
const REGIONS: [Region, string][] = [["northeast", "Northeast"], ["midwest", "Midwest"], ["south", "South"], ["west", "West"]];

const systemTable = mdTable(
  ["Year", "Forced-air furnace", "Heat pump", "Hot water or steam", "Other or none"],
  [1985, 2000, 2010, 2015, 2021, 2024, last.year].map((y) => {
    const r = sys("us", y);
    return [String(y), `${r.furnace}%`, `${r.heatPump}%`, `${r.hotWater}%`, `${r.other}%`];
  }),
);
const regionTable = mdTable(
  ["Heat pump share", "2000", "2015", "2021", String(last.year)],
  REGIONS.map(([key, label]) => [label, ...[2000, 2015, 2021, last.year].map((y) => `${sys(key, y).heatPump}%`)]),
);
const fuelTable = mdTable(
  [`Electric heat, ${last.year}`, "Single-family houses", "Apartments"],
  [["us", "United States"] as [Region, string], ...REGIONS].map(([key, label]) => [label, `${fuel(key, last.year).electricity}%`, `${apt(key, last.year).electricity}%`]),
);

claim(last.year === 2025, "latest year is 2025");
claim(last.furnace! >= last.heatPump! && last.furnace! - last.heatPump! <= 3, "furnaces barely ahead");
claim(SYSTEM.us.every((r) => r.heatPump === null || r.year === last.year || r.heatPump < last.heatPump!), "highest heat pump share in the series");
claim(recentRun[0] === 2023 && recentRun.length === 3 && earlierEnd === 1985, "electricity leads again since 2023, last before in 1985");
claim(sys("west", last.year).heatPump! > 2 * sys("west", 2021).heatPump!, "West more than doubled since 2021");
claim(sys("midwest", last.year).heatPump! < sys("midwest", 2015).heatPump!, "Midwest fell since 2015");
claim(sys("south", last.year).heatPump === sys("south", 2015).heatPump, "South unchanged against 2015");
claim(apt("us", last.year).electricity! > lastFuel.electricity!, "apartments more electric than houses");
claim(aptSys("us").heatPump! > aptSys("us").furnace!, "apartments favor heat pumps");
claim(sys("us", last.year).heatPump! - sys("us", 2021).heatPump! === 10, "ten points since 2021");
claim(sys("west", 2022).heatPump! > sys("west", 2021).heatPump!, "West rising by 2022");

const content = `
Heat pumps have nearly caught forced-air furnaces in new American houses. Of single-family houses completed in ${last.year}, ${last.heatPump}% had a heat pump and ${last.furnace}% had a forced-air furnace, according to the Census Bureau.

A one-point gap is smaller than the survey's margin of error, so the two are best read as level. The heat pump share is the highest in a series that starts in the 1970s. It was ${sys("us", 2000).heatPump}% in 2000.

## Finished homes, not started ones

The figures here count houses completed during the year. The National Association of Home Builders, working from the same Census survey, reported in December that heat pumps slightly outnumbered forced-air systems among homes started in ${last.year}. The two findings describe different groups of houses, and both gaps are small.

## What the two machines do

A furnace makes heat, by burning a fuel or with electric elements, and a fan pushes warm air through ducts. A heat pump moves heat instead of making it, drawing it from outdoor air or from the ground, and can run in reverse to cool the house.

The Census category counts only centrally installed heat pumps with ducts to the rooms, so ductless mini-splits are not included. It covers both air-source and ground-source models; ground-source systems are a small part of it.

The group called other or none includes electric baseboard, panel and radiant heat, space heaters, floor or wall furnaces and solar.

## The long view

${systemTable}

The climb has not been smooth. The heat pump share was higher in 1985, at ${sys("us", 1985).heatPump}%, than in 2000. Furnaces held a clear majority through the 2000s and have lost ground since.

Hot water and steam systems, and the group of other types, have shrunk to a few percent between them. New houses now mostly choose between two options.

## What changed since 2021

The most recent shift has been quick. In 2021 the heat pump share was ${sys("us", 2021).heatPump}% and the furnace share was ${sys("us", 2021).furnace}%, a gap of ${sys("us", 2021).furnace! - sys("us", 2021).heatPump!} points. By ${last.year} the gap was ${last.furnace! - last.heatPump!} point.

The heat pump share rose ${sys("us", last.year).heatPump! - sys("us", 2021).heatPump!} points, just beyond the roughly 9 points needed for confidence at the 90% level, assuming 2021 was measured about as precisely as ${last.year}. The latest one-year change, from ${sys("us", 2024).heatPump}% in 2024 to ${last.heatPump}%, is small enough that it could be noise.

The national number is also a weighted mix. It depends on what builders install in each place and on where they happen to be building. A year with more construction in the South would raise the heat pump share even if no builder changed their mind.

## Four regions, four stories

${regionTable}

The Northeast's rise since 2021 and the South's are too small, given their sampling error, to be sure of.

The South has used heat pumps widely for decades, and its share in ${last.year} was the same as in 2015. It is also the region that builds the most new houses, so it pulls the national figure toward its own level.

The largest recent change is in the West, where the share went from ${sys("west", 2021).heatPump}% in 2021 to ${sys("west", last.year).heatPump}% in ${last.year}, although the regional estimate is rough, with a standard error of about 9 points. California's 2022 energy code, which applies to permits sought from the start of 2023, encourages electric heat pumps. These tables give no state detail, so they cannot show how much of the West's change comes from that. The figure was already higher in 2022, at ${sys("west", 2022).heatPump}%, before the code could have applied to most finished homes, although a change of that size is within the margin of error.

The Midwest has gone the other direction over a longer span. Its share was ${sys("midwest", 2015).heatPump}% in 2015, ${sys("midwest", 2021).heatPump}% in 2021 and ${sys("midwest", last.year).heatPump}% in ${last.year}, and furnaces remain the standard there. The data does not record why builders choose.

## Fuel is a different question

The Census Bureau also records the main heating fuel. Electricity was used in ${lastFuel.electricity}% of new single-family houses in ${last.year} and gas, which includes propane, in ${lastFuel.gas}%.

Electricity led from ${electricLed[0]} to ${earlierEnd}, then gas led until electricity moved ahead again in ${recentRun[0]}.

Equipment and fuel do not map one to one. Among new houses with a forced-air furnace in ${last.year}, ${WITHIN.furnace.electricity}% used electricity and ${WITHIN.furnace.gas}% used gas. Among those with a heat pump, ${WITHIN.heatPump.electricity}% were recorded as electric and ${WITHIN.heatPump.gas}% as gas, which can reflect systems with a gas backup.

So a rise in heat pumps is not an equal fall in gas, and some of the electric total is not heat pumps.

## Apartments are further along

${fuelTable}

Among apartments in multifamily buildings completed in ${last.year}, ${apt("us", last.year).electricity}% were heated with electricity. That is well above the share for houses. A separate Census table on equipment shows that ${aptSys("us").heatPump}% of apartments completed in ${last.year} had a central heat pump and ${aptSys("us").furnace}% a forced-air furnace. The heat pump shares were ${aptSys("northeast").heatPump}% in the Northeast, ${aptSys("midwest").heatPump}% in the Midwest, ${aptSys("south").heatPump}% in the South and ${aptSys("west").heatPump}% in the West, with standard errors of about 3 points nationally and 5 to 8 points by region.

## What the categories leave out

The system table records each house once, with no separate category for homes that pair a heat pump with gas backup. The fuel table likewise records one main fuel.

It also says nothing about efficiency. Two houses counted as having heat pumps can use very different amounts of electricity, depending on the equipment, the insulation, the size of the house and the weather.

And it does not measure emissions or bills. Those depend on how local electricity is generated, what it costs and what gas costs. A shift in equipment is one input to those questions, not an answer to them.

## New homes are not the whole housing stock

These figures describe homes finished in a single year. Most Americans live in homes built long ago, with equipment that may have been replaced once or more since.

A change in new construction therefore moves the national mix slowly. It does, however, shape what those particular homes will use for many years, since switching fuel later can mean new pipes, wiring or ducts.

## How to read the next headline

"Heat pumps outsell furnaces" and "heat pumps are in half of new houses" are different claims. The first usually refers to equipment shipments, which include replacements in existing homes. The second is about new construction. This article addresses only the second.

Check the region as well. A national average can rise because one region changes a great deal while others stand still.

## Cautions about the data

The figures come from a sample of new construction, so they carry sampling error. For the national system shares the published standard error is about 4 percentage points, and it is larger for some regions. Small year-to-year moves should not be read as trends.

Single-family figures include houses built to be rented.

Each house is assigned one main heating system and one main fuel. Backup and supplemental heat are not counted separately. Two early Northeast rows whose published shares do not add up are left out of the charts.

## How this was built

A script downloads the Census Bureau's tables on heating systems and fuels for houses and apartments and reads the national and regional percentages. They were retrieved on December ${Number(RETRIEVED.slice(8))}, ${RETRIEVED.slice(0, 4)}.

Sources:
[Census-Chars]: U.S. Census Bureau — Characteristics of New Housing https://www.census.gov/construction/chars/current.html
[Census-Heating-System]: U.S. Census Bureau — Type of heating system in new single-family houses https://www.census.gov/construction/chars/xls/heatsystem_cust.xls
[Census-Heating-Fuel]: U.S. Census Bureau — Type of heating fuel in new single-family houses https://www.census.gov/construction/chars/xls/heatingfuel_cust.xls
[Census-Fuel-by-System]: U.S. Census Bureau — Heating fuel by heating system, new single-family houses https://www.census.gov/construction/chars/xls/heatfuelbysystem_cust.xls
[Census-Apartment-System]: U.S. Census Bureau — Heating systems in new multifamily units https://www.census.gov/construction/chars/xls/mfu_heatsystem_cust.xls
[Census-Apartment-Fuel]: U.S. Census Bureau — Heating fuel in new multifamily units https://www.census.gov/construction/chars/xls/mfu_heatingfuel_cust.xls
[Census-Definitions]: U.S. Census Bureau — Survey of Construction definitions https://www.census.gov/construction/soc/definitions.html
[NAHB-Starts]: National Association of Home Builders — HVAC in New Construction in 2025 (homes started) https://eyeonhousing.org/2026/12/hvac-in-new-construction-in-2025/
[CEC-2022]: California Energy Commission — 2022 Building Energy Efficiency Standards https://www.energy.ca.gov/programs-and-topics/programs/building-energy-efficiency-standards/2022-building-energy-efficiency
`.trim();

export const post: Post = {
  id: "l2-heating",
  slug: "heat-pumps-nearly-catch-furnaces-in-new-us-houses",
  title: "Heat Pumps Have Nearly Caught Furnaces in New U.S. Houses",
  excerpt: `${last.heatPump}% of single-family houses completed in ${last.year} had a heat pump and ${last.furnace}% a forced-air furnace. The largest recent change was in the West.`,
  content,
  category: "Energy",
  themeId: "measurement-science",
  imageUrl: "/images/energy-heat-pumps-nearly-catch-furnaces-in-new-us-houses-hero.png",
  imageAlt: "Share of new single-family houses with a heat pump or a forced-air furnace since 1978",
  publishedAt: "2026-12-24",
  visualization: "l2-heating",
  format: "data-story",
  tags: ["heat pumps", "housing", "energy", "construction", "Census"],
  keyPoints: [
    `${last.year}: heat pumps ${last.heatPump}%, forced-air furnaces ${last.furnace}%.`,
    `The West went from ${sys("west", 2021).heatPump}% heat pumps in 2021 to ${sys("west", last.year).heatPump}%.`,
    `Electricity has been the leading fuel again since ${recentRun[0]}.`,
    `${apt("us", last.year).electricity}% of new apartments heat with electricity.`,
  ],
};
