// Nobel Prize API: age at award, prize sharing and laureates' sex, by decade and category.
import { fetchJson, today, writeDataModule } from "./lib.mjs";

const data = await fetchJson("https://api.nobelprize.org/2.1/laureates?limit=2000");
if (data.laureates.length !== data.meta.count) throw new Error("laureate list is incomplete");

const AWARDS = [];
for (const who of data.laureates) {
  for (const prize of who.nobelPrizes) {
    const year = Number(prize.awardYear);
    let age = null;
    if (who.birth?.date) {
      const [y, m, d] = who.birth.date.split("-").map(Number);
      // Age on 10 December of the award year; with no month or day, the difference in years.
      age = year - y - (m === 12 && d > 10 ? 1 : 0);
    }
    AWARDS.push({
      year,
      category: prize.category.en,
      name: who.knownName?.en ?? who.orgName?.en ?? who.fullName?.en,
      age,
      sex: who.orgName ? "organization" : who.gender,
      yearOnlyBirth: Boolean(who.birth?.date?.endsWith("-00")),
    });
  }
}
AWARDS.sort((a, b) => a.year - b.year || a.category.localeCompare(b.category) || a.name.localeCompare(b.name));

writeDataModule("src/data/lane2/nobel-ages.data.ts", {
  script: "scripts/lane2/fetch-nobel-ages.mjs",
  types: `export type Award = { year: number; category: string; name: string; age: number | null; sex: string; yearOnlyBirth: boolean };`,
  exports: {
    RETRIEVED: { value: today() },
    AWARDS: { type: "Award[]", value: AWARDS },
  },
});
