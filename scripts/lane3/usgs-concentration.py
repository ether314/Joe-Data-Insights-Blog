"""Rebuild the commodity concentration data file.

Usage: python3 scripts/lane3/usgs-concentration.py MCS2026_Commodities_Data.csv
(from the USGS Mineral Commodity Summaries 2026 data release on ScienceBase)
"""
import csv, re, json, collections, pathlib, sys
src = sys.argv[1]
rows = list(csv.DictReader(open(src, encoding="utf-8-sig", errors="replace")))
def num(v):
    v = v.replace(",", "").strip()
    return float(v) if re.fullmatch(r"\d+(\.\d+)?", v) else None
# (label, commodity, normalized detail, reliance detail filter)
W = [("Antimony","Antimony","Mine production"),("Bauxite","Bauxite","Bauxite, mine production"),("Bismuth (refined)","Bismuth","Refinery production"),
 ("Chromium","Chromium","Mine production"),("Cobalt (mined)","Cobalt","Mine production"),("Copper (mined)","Copper","Mine production"),
 ("Copper (refined)","Copper","Refinery production"),("Fluorspar","Fluorspar","Mine production"),("Gallium (primary)","Gallium","Primary production"),
 ("Graphite (natural)","Graphite (Natural)","Mine production"),("Helium","Helium","Helium Production"),("Indium (refined)","Indium","Refinery production"),
 ("Lithium (mined)","Lithium","Mine production"),("Magnesium metal","Magnesium Metal","Smelter production"),("Manganese","Manganese","Mine production"),
 ("Nickel (mined)","Nickel","Mine production"),("Niobium","Niobium (Columbium)","Mine production"),("Palladium","Palladium","Mine production: Palladium"),
 ("Phosphate rock","Phosphate Rock","Mine production"),("Platinum","Platinum","Mine production: Platinum"),("Potash","Potash","Mine production"),
 ("Rare earths (mined)","Rare Earths","Mine production"),("Silicon metal","Silicon","Silicon metal"),("Tantalum","Tantalum","Mine production"),
 ("Tin (mined)","Tin","Mine production"),("Titanium sponge","Titanium Sponge Metal","Titanium sponge metal production"),("Tungsten","Tungsten","Mine production"),
 ("Vanadium","Vanadium","Mine production"),("Zinc (mined)","Zinc","Mine production")]
pick = {"Rare Earths": "Compounds and metals", "Silicon": "Silicon metal", "Zinc": "Refined zinc"}
NOTE = {"Rare Earths": "reliance is for compounds and metals", "Zinc": "reliance is for refined zinc", "Copper": "reliance is for refined copper"}
short = {"Congo (Kinshasa)": "DR Congo", "Korea, Republic of": "South Korea"}
out = []
for label, com, detail in W:
    c = {}
    for r in rows:
        if r["Commodity"] == com and r["Section"].startswith("World") and r["Year"] == "2025" and r["Statistics"].startswith("Production") \
           and re.sub(r"[:,]\s*rounded", "", r["Statistics_detail"]).strip() == detail:
            c[r["Country"]] = r["Value"]
    named = {k: num(v) for k, v in c.items() if not k.lower().startswith(("world", "other")) and num(v) is not None}
    total = num(next(v for k, v in c.items() if k.lower().startswith("world total")))
    if com == "Gallium":  # the published total is rounded to China's own figure
        total = sum(num(v) or 0 for k, v in c.items() if not k.lower().startswith("world"))
    top = sorted(named.items(), key=lambda kv: -kv[1])[:3]
    nir = [r["Value"] for r in rows if r["Commodity"] == com and r["Year"] == "2025" and "Net import reliance" in r["Statistics_detail"]
           and pick.get(com, "") in r["Statistics_detail"]]
    reliance = nir[0] if nir else ("100" if com == "Titanium Sponge Metal" else "NA")
    out.append({"label": label, "leader": short.get(top[0][0], top[0][0]), "top1": round(top[0][1] / total * 100), "top3": round(sum(v for _, v in top) / total * 100),
                "top3Names": ", ".join(short.get(k, k) for k, _ in top), "usReliance": reliance, "note": NOTE.get(com, ""),
                "usWithheld": c.get("United States", "").strip() == "W"})
out.sort(key=lambda o: -o["top1"])

china = [o for o in out if o["leader"] == "China"]
half = [o for o in out if o["top1"] >= 50]
china_half = [o for o in half if o["leader"] == "China"]
def nirnum(s):
    if s.startswith(">"): return float(s[1:])
    return num(s)
full = [o for o in out if o["usReliance"] == "100"]
heavy = [o for o in out if (nirnum(o["usReliance"]) or 0) >= 50 and not o["usReliance"].startswith("<")]
summary = dict(n=len(out), china=len(china), half=len(half), china_half=len(china_half), full=[o["label"] for o in full], heavy=len(heavy))
print(summary)
for o in out: print(o["label"], o["leader"], o["top1"], o["top3"], o["usReliance"])

body = ",\n".join("  " + json.dumps(o) for o in out)
ts = f'''/**
 * Country concentration of world production, 2025 estimates.
 * Computed by scripts/lane3/usgs-concentration.py method from the USGS
 * "Mineral Commodity Summaries 2026" data release (commodity statistics CSV).
 * Shares are a country's output over the world total; "Other countries" is never
 * ranked, and countries whose output USGS withholds cannot appear.
 */

export type CommodityRow = {{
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
}};

export const COMMODITIES: CommodityRow[] = [
{body},
];

export const HEADLINE = {{
  stages: {len(out)},
  chinaLeads: {len(china)},
  overHalf: {len(half)},
  chinaOverHalf: {len(china_half)},
}};

export const SOURCE_URL = "https://pubs.usgs.gov/periodicals/mcs2026/mcs2026.pdf";

export const SOURCE_NOTE =
  "Source: USGS Mineral Commodity Summaries 2026; 2025 production is estimated. Theta Scribe computed the shares from the USGS data release.";
'''
pathlib.Path("src/data/chokepoint-commodities-research-2026-data.ts").write_text(ts)

