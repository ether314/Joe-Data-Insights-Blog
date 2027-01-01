/**
 * The archive and desk pages' filters. Months are UTC, as formatPostDate shows
 * them, and written "2026-08".
 */
import { CATEGORIES, categorySlug, slugToCategory, type Category, type PostCardData } from "@/types/post";

export interface DeskCount {
  category: Category;
  count: number;
}

export interface ArchiveSummary {
  total: number;
  desks: DeskCount[];
  /** Every month from the first story to the last, the quiet ones too. */
  months: string[];
}

export interface ArchiveFilter {
  desk?: Category;
  month?: string;
}

export function monthKey(iso: string): string {
  return new Date(iso).toISOString().slice(0, 7);
}

const longMonth = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const shortMonth = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

const monthStart = (month: string) => new Date(`${month}-01T00:00:00Z`);

export const monthName = (month: string) => longMonth.format(monthStart(month));
export const monthAbbr = (month: string) => shortMonth.format(monthStart(month));

function monthsBetween(first: string, last: string): string[] {
  const months: string[] = [];
  for (const date = monthStart(first); monthKey(date.toISOString()) <= last; date.setUTCMonth(date.getUTCMonth() + 1)) {
    months.push(monthKey(date.toISOString()));
  }
  return months;
}

export function summarizeArchive(posts: Pick<PostCardData, "category" | "publishedAt">[]): ArchiveSummary {
  const months = posts.map((post) => monthKey(post.publishedAt)).sort();
  return {
    total: posts.length,
    desks: CATEGORIES.map((category) => ({
      category,
      count: posts.filter((post) => post.category === category).length,
    })),
    months: months.length ? monthsBetween(months[0], months[months.length - 1]) : [],
  };
}

export function filterPosts<T extends Pick<PostCardData, "category" | "publishedAt">>(
  posts: T[],
  { desk, month }: ArchiveFilter,
): T[] {
  return posts.filter(
    (post) => (!desk || post.category === desk) && (!month || monthKey(post.publishedAt) === month),
  );
}

/** "?desk=energy&month=2026-08". A value the archive does not have is ignored. */
export function parseArchiveQuery(search: string, months: string[]): ArchiveFilter {
  const query = new URLSearchParams(search);
  const month = query.get("month") ?? "";
  return {
    desk: slugToCategory(query.get("desk") ?? ""),
    month: months.includes(month) ? month : undefined,
  };
}

export function archiveQuery({ desk, month }: ArchiveFilter): string {
  const query = new URLSearchParams();
  if (desk) query.set("desk", categorySlug(desk));
  if (month) query.set("month", month);
  const text = query.toString();
  return text ? `?${text}` : "";
}
