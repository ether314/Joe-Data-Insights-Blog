import { formatDistanceToNow } from "date-fns";

// Dates are shown in UTC: a date-only ISO string ("2026-12-23") parses as UTC midnight,
// so formatting in the reader's zone would show the previous day west of UTC.
const postDateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatPostDate(iso: string): string {
  return postDateFormat.format(new Date(iso));
}

export function formatRelativeDate(iso: string): string {
  return formatDistanceToNow(new Date(iso), { addSuffix: true });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
