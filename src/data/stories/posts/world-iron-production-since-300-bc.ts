import type { Post } from "@/types/post";
import { claim } from "../claim.ts";
import { CENTURIES, TOP_2025 } from "../iron-output.data.ts";

const at = (year: number) => CENTURIES.find((c) => c.year === year)!;
const mt = (v: number) => (v / 1e6).toFixed(v < 1e8 ? 1 : 0);
const pct = (v: number) => Math.round(100 * v);
const num = (v: number) => (Math.round(v / 100) * 100).toLocaleString("en-US");
const first = CENTURIES[0];
const last = CENTURIES[CENTURIES.length - 1];
const times = Math.round(at(1900).total / at(1800).total);

claim(first.year === -300 && last.year === 2025, "the series runs from 300 BC to 2025");
claim(at(100).shares["Europe & Mediterranean"] > 0.7, "Rome-era Europe and the Mediterranean hold most output at AD 100");
claim(at(1100).shares.China > 0.5, "China makes over half in 1100");
claim(TOP_2025[0][0] === "China" && TOP_2025[1][0] === "India", "China and India lead in 2025");
claim(at(500).total < at(400).total * 0.75, "a sharp fall by AD 500");

const rows = [-300, 100, 500, 1100, 1500, 1800, 1900, 2000, 2025]
  .map((y) => {
    const c = at(y);
    return `| ${c.label} | ${c.total < 1e7 ? `${num(c.total)} t` : `${mt(c.total)} million t`} | ${c.statistics ? "statistics" : "reconstruction"} |`;
  })
  .join("\n");

const content = `
Around 300 BC the whole world made something like **${num(first.total)} tons of iron a year**, and that number could easily be off by half either way. In 2025 it made **${mt(last.total)} million tons**.

| Year | World primary iron a year | Basis |
| --- | ---: | --- |
${rows}

"Iron" here means primary metal: bloomery iron before blast furnaces, then pig iron, then pig iron plus direct-reduced iron in modern times. It is not crude steel, and it is not iron ore.

## Rome, then Song China

At AD 100 Europe and the Mediterranean, mostly the Roman Empire, account for about **${pct(at(100).shares["Europe & Mediterranean"])}%** of the total. By AD 500 world output had fallen by almost half from its AD 100 level and stood ${pct(1 - at(500).total / at(400).total)}% below AD 400.

The next great producer was Song China. At 1100 China makes about **${pct(at(1100).shares.China)}%** of the world's iron, built on estimates of roughly 75,000 to 114,000 tons a year. Both the Roman and the Song figures rest on single-author reconstructions that other historians dispute.

## The century that changed the scale

World output grew slowly for two thousand years. Then, between 1800 and 1900, it multiplied about **${times} times**, from ${mt(at(1800).total)} million tons to ${mt(at(1900).total)} million. In 1900 the United States made about 34% of it, the United Kingdom 22% and Germany 20%.

## Today's producers

China made **${pct(last.shares.China)}%** of the world's primary iron in 2025. India is second once direct-reduced iron is counted.

| Country | 2025, million t |
| --- | ---: |
${TOP_2025.map(([name, v]) => `| ${name} | ${mt(v)} |`).join("\n")}

Iron ore is a different ranking: Australia leads in ore mined, while China leads in iron made from it.

## How much to trust each part

* **Statistics.** Production tables cover 121 of the 140 years from 1850 to 1989 and every year from 1990 to 2025. Of the century marks shown here, 1900, 2000 and 2025 are statistics.
* **Reconstructions.** Everything before 1850 comes from a few published anchors plus population-based assumptions that we made to fill the gaps. Read those figures as orders of magnitude. The chart shows a likely range for each.
* **Countries.** There are no modern countries before about 1500, so the early series uses regions and empires.
* **Not checked at the original.** Some anchors, including Hartwell's figures for the years 806 and 998 and an early-medieval European series, are quoted second-hand.

Sources:

[Craddock]: Roman output, as discussed by Poehler and others (2019) https://gwern.net/doc/technology/2019-poehler.pdf
[Hartwell]: Iron and coal industries in Northern Sung China, Journal of Asian Studies (1962) https://www.cambridge.org/core/journals/journal-of-asian-studies/article/revolution-in-the-chinese-iron-and-coal-industries-during-the-northern-sung-9601126-ad/C4ED428E19B0A04C7225BB57822C89DF
[Wagner]: Donald B. Wagner on Han ironworks https://donwagner.dk/EncIt/EncIt.html
[USGS]: Historical world iron and steel statistics, Data Series 896 https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/mineral-pubs/historical-statistics/global/ds896-iron-steel.xlsx
[worldsteel]: World Steel in Figures 2026 https://worldsteel.org/wp-content/uploads/World-Steel-in-Figures-2026.pdf
[Midrex]: World Direct Reduction Statistics 2025 https://www.midrex.com/world-dri-statistics/world-dri-production-reaches-151-0-mt-in-2025/Midrex-STATS-book-2025-FINAL.pdf
`;

export const post: Post = {
  id: "world-iron-production-since-300-bc",
  slug: "world-iron-production-since-300-bc",
  title: "Who Made the World's Iron, From Rome to China: 2,300 Years in One Chart",
  excerpt: `From about ${num(first.total)} tons a year around 300 BC to ${mt(last.total)} million in 2025, and who led along the way.`,
  content,
  category: "Industry",
  themeId: "heavy-industrial-capacity",
  imageUrl: "/images/thumbs/world-iron-production-since-300-bc.jpg",
  imageAlt: `Photo: sparks flying from metal being ground, with "59%", China's share of world primary iron in 2025`,
  publishedAt: "2027-01-01T12:10:00Z",
  visualization: "story-iron-output",
  format: "data-story",
  tags: ["iron", "history", "Rome", "China", "industry"],
  keyPoints: [
    `World primary iron went from roughly ${num(first.total)} tons a year around 300 BC to ${mt(last.total)} million tons in 2025.`,
    `Output multiplied about ${times} times between 1800 and 1900.`,
    "Figures before 1850 are reconstructions with wide ranges, not measurements.",
  ],
};
