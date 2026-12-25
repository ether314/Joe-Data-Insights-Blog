// Run with a US time zone to prove post dates do not shift a day back:
//   TZ=America/New_York npx tsx scripts/test-post-dates-utc.ts
import { formatPostDate } from "../src/lib/utils";

const cases: [string, string][] = [
  ["2026-12-23", "Dec 23, 2026"], // date-only: UTC midnight, must not read as Dec 22
  ["2026-12-24", "Dec 24, 2026"],
  ["2026-01-05", "Jan 5, 2026"], // no zero padding on the day
  ["2026-12-23T07:59:00Z", "Dec 23, 2026"], // before 08:00Z
  ["2026-12-23T23:30:00Z", "Dec 23, 2026"], // late UTC evening
];

let failed = 0;
for (const [iso, want] of cases) {
  const got = formatPostDate(iso);
  if (got !== want) {
    console.log("FAIL", iso, "| got", JSON.stringify(got), "| want", JSON.stringify(want));
    failed++;
  }
}
if (failed) process.exit(1);
console.log(`All ${cases.length} post dates OK in TZ=${process.env.TZ ?? "(default)"}`);
