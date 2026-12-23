/**
 * Country concentration of world production, 2025 estimates.
 * Computed by scripts/lane3/usgs-concentration.py method from the USGS
 * "Mineral Commodity Summaries 2026" data release (commodity statistics CSV).
 * Shares are a country's output over the world total; "Other countries" is never
 * ranked, and countries whose output USGS withholds cannot appear.
 */

export type CommodityRow = {
  label: string;
  leader: string;
  /** Leading country share of world production, % */
  top1: number;
  /** Combined share of the three largest named countries, % */
  top3: number;
  top3Names: string;
  /** US net import reliance as published: a number, ">50", "E" (net exporter) or "NA" */
  usReliance: string;
  note: string;
  usWithheld: boolean;
};

export const COMMODITIES: CommodityRow[] = [
  {"label": "Gallium (primary)", "leader": "China", "top1": 99, "top3": 100, "top3Names": "China, Russia, Japan", "usReliance": "100", "note": "", "usWithheld": false},
  {"label": "Niobium", "leader": "Brazil", "top1": 93, "top3": 99, "top3Names": "Brazil, Canada, DR Congo", "usReliance": "100", "note": "", "usWithheld": false},
  {"label": "Bismuth (refined)", "leader": "China", "top1": 88, "top3": 97, "top3Names": "China, South Korea, Japan", "usReliance": "92", "note": "", "usWithheld": false},
  {"label": "Silicon metal", "leader": "China", "top1": 87, "top3": 94, "top3Names": "China, Brazil, Norway", "usReliance": ">50", "note": "", "usWithheld": true},
  {"label": "Magnesium metal", "leader": "China", "top1": 86, "top3": 94, "top3Names": "China, Russia, Brazil", "usReliance": ">75", "note": "", "usWithheld": false},
  {"label": "Tungsten", "leader": "China", "top1": 79, "top3": 85, "top3Names": "China, Vietnam, Kazakhstan", "usReliance": ">50", "note": "", "usWithheld": false},
  {"label": "Graphite (natural)", "leader": "China", "top1": 78, "top3": 86, "top3Names": "China, Madagascar, Tanzania", "usReliance": "100", "note": "", "usWithheld": false},
  {"label": "Vanadium", "leader": "China", "top1": 75, "top3": 98, "top3Names": "China, Russia, Brazil", "usReliance": "41", "note": "", "usWithheld": false},
  {"label": "Cobalt (mined)", "leader": "DR Congo", "top1": 74, "top3": 91, "top3Names": "DR Congo, Indonesia, Russia", "usReliance": "79", "note": "", "usWithheld": false},
  {"label": "Platinum", "leader": "South Africa", "top1": 71, "top3": 93, "top3Names": "South Africa, Russia, Zimbabwe", "usReliance": "89", "note": "", "usWithheld": false},
  {"label": "Titanium sponge", "leader": "China", "top1": 70, "top3": 91, "top3Names": "China, Japan, Russia", "usReliance": "100", "note": "", "usWithheld": false},
  {"label": "Indium (refined)", "leader": "China", "top1": 69, "top3": 91, "top3Names": "China, South Korea, Japan", "usReliance": "100", "note": "", "usWithheld": false},
  {"label": "Rare earths (mined)", "leader": "China", "top1": 69, "top3": 90, "top3Names": "China, United States, Australia", "usReliance": "E", "note": "net exporter of mineral concentrates; reliance on imports of compounds and metals is 67%", "usWithheld": false},
  {"label": "Nickel (mined)", "leader": "Indonesia", "top1": 67, "top3": 79, "top3Names": "Indonesia, Philippines, Russia", "usReliance": "41", "note": "", "usWithheld": false},
  {"label": "Fluorspar", "leader": "China", "top1": 60, "top3": 90, "top3Names": "China, Mexico, Mongolia", "usReliance": "100", "note": "", "usWithheld": false},
  {"label": "Tantalum", "leader": "DR Congo", "top1": 52, "top3": 84, "top3Names": "DR Congo, Rwanda, Nigeria", "usReliance": "100", "note": "", "usWithheld": false},
  {"label": "Copper (refined)", "leader": "China", "top1": 48, "top3": 64, "top3Names": "China, DR Congo, Chile", "usReliance": "57", "note": "reliance is for refined copper", "usWithheld": false},
  {"label": "Chromium", "leader": "South Africa", "top1": 45, "top3": 76, "top3Names": "South Africa, Turkey, Kazakhstan", "usReliance": "79", "note": "", "usWithheld": false},
  {"label": "Palladium", "leader": "Russia", "top1": 44, "top3": 89, "top3Names": "Russia, South Africa, Canada", "usReliance": "57", "note": "", "usWithheld": false},
  {"label": "Phosphate rock", "leader": "China", "top1": 44, "top3": 66, "top3Names": "China, Morocco, United States", "usReliance": "16", "note": "", "usWithheld": false},
  {"label": "Helium", "leader": "United States", "top1": 43, "top3": 85, "top3Names": "United States, Qatar, Russia", "usReliance": "E", "note": "", "usWithheld": false},
  {"label": "Manganese", "leader": "South Africa", "top1": 38, "top3": 73, "top3Names": "South Africa, Gabon, Ghana", "usReliance": "100", "note": "", "usWithheld": false},
  {"label": "Antimony", "leader": "China", "top1": 36, "top3": 85, "top3Names": "China, Russia, Tajikistan", "usReliance": "91", "note": "", "usWithheld": true},
  {"label": "Bauxite", "leader": "Guinea", "top1": 34, "top3": 76, "top3Names": "Guinea, Australia, China", "usReliance": ">75", "note": "", "usWithheld": true},
  {"label": "Lithium (mined)", "leader": "Australia", "top1": 32, "top3": 72, "top3Names": "Australia, China, Chile", "usReliance": ">50", "note": "", "usWithheld": true},
  {"label": "Zinc (mined)", "leader": "China", "top1": 32, "top3": 52, "top3Names": "China, Peru, Australia", "usReliance": "E", "note": "net exporter of ores and concentrates; reliance on imports of refined zinc is 73%", "usWithheld": false},
  {"label": "Potash", "leader": "Canada", "top1": 31, "top3": 64, "top3Names": "Canada, Russia, China", "usReliance": "92", "note": "", "usWithheld": false},
  {"label": "Tin (mined)", "leader": "China", "top1": 24, "top3": 57, "top3Names": "China, Indonesia, Peru", "usReliance": "77", "note": "reliance is for refined tin", "usWithheld": false},
  {"label": "Copper (mined)", "leader": "Chile", "top1": 23, "top3": 49, "top3Names": "Chile, DR Congo, Peru", "usReliance": "57", "note": "reliance is for refined copper", "usWithheld": false},
];

export const HEADLINE = {
  stages: 29,
  chinaLeads: 16,
  overHalf: 16,
  chinaOverHalf: 11,
};

export const SOURCE_URL = "https://pubs.usgs.gov/periodicals/mcs2026/mcs2026.pdf";

export const SOURCE_NOTE =
  "Source: USGS Mineral Commodity Summaries 2026; 2025 production is estimated. Theta Scribe computed the shares from the USGS data release.";
