import json, datetime, sys
src, out = sys.argv[1], sys.argv[2]
day = datetime.date.fromisoformat
files = {"Amazon": "AMZN_PaymentsToAcquireProductiveAssets.json", "Microsoft": "MSFT_PaymentsToAcquirePropertyPlantAndEquipment.json",
         "Alphabet": "GOOG_PaymentsToAcquirePropertyPlantAndEquipment.json", "Meta": "META_PaymentsToAcquirePropertyPlantAndEquipment.json",
         "Oracle": "ORCL_PaymentsToAcquirePropertyPlantAndEquipment.json"}
# first month of each fiscal year
fy_start = {"Amazon": 1, "Alphabet": 1, "Meta": 1, "Microsoft": 7, "Oracle": 6}
result, meta = {}, {}
for name, f in files.items():
    d = json.load(open(f"{src}/{f}"))
    ytd = {}  # (fiscal-year start date, months elapsed) -> (value, end, filed, form)
    for u in sorted(d["units"]["USD"], key=lambda u: u.get("filed", "")):
        if "start" not in u or u.get("form") not in ("10-Q", "10-K"): continue
        s, e = day(u["start"]), day(u["end"])
        months = round((e - s).days / 30.44)
        if s.month != fy_start[name] or s.day != 1 or months not in (3, 6, 9, 12): continue
        ytd[(s, months)] = (u["val"], e, u["filed"], u["form"])
    quarters = {}
    for (s, months), (val, end, filed, form) in ytd.items():
        prev = 0 if months == 3 else ytd.get((s, months - 3), (None,))[0]
        if prev is None: continue
        # calendar quarter holding the middle of the fiscal quarter
        mid = end - datetime.timedelta(days=45)
        label = f"{mid.year} Q{(mid.month - 1) // 3 + 1}"
        quarters[label] = round((val - prev) / 1e9, 2)
    result[name] = quarters
    meta[name] = {"cik": d["cik"], "tag": d["tag"], "latestEnd": max(v[1] for v in ytd.values()).isoformat(),
                  "latestFiled": max(v[2] for v in ytd.values())}
labels = [f"{y} Q{q}" for y in (2023, 2024, 2025, 2026) for q in (1, 2, 3, 4)]
rows = [dict(quarter=l, **{n: result[n][l] for n in files}) for l in labels if all(l in result[n] for n in files)]
json.dump({"rows": rows, "meta": meta, "extra": {n: {k: v for k, v in result[n].items() if k > rows[-1]["quarter"]} for n in files}},
          open(out, "w"), indent=1)
