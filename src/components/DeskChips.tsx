import type { CSSProperties, ReactNode } from "react";
import Link from "@/components/Link";
import type { DeskCount } from "@/lib/archive";
import { CATEGORY_THEMES } from "@/lib/category-themes";
import { categorySlug, type Category } from "@/types/post";

interface DeskChipsProps {
  desks: DeskCount[];
  total: number;
  selected?: Category;
  /** Filters in place. Without it, each chip is a link to the desk's page. */
  onSelect?: (desk: Category | undefined) => void;
}

/** One chip per desk, after "All desks". */
export function DeskChips({ desks, total, selected, onSelect }: DeskChipsProps) {
  const chips = [
    { desk: undefined, name: "All desks", count: total, color: "var(--accent)", href: "/blog" },
    ...desks
      .filter(({ count }) => count > 0)
      .map(({ category, count }) => ({
        desk: category,
        name: category,
        count,
        color: CATEGORY_THEMES[category].accent,
        href: `/category/${categorySlug(category)}`,
      })),
  ];

  return (
    <ul className="flex flex-wrap gap-2" aria-label={onSelect ? "Filter by desk" : "Desks"}>
      {chips.map(({ desk, name, count, color, href }) => {
        const style = { "--desk": color } as CSSProperties;
        const label: ReactNode = (
          <>
            {name} <span className="desk-chip-count">{count}</span>
          </>
        );
        return (
          <li key={name}>
            {onSelect ? (
              <button
                type="button"
                className="desk-chip"
                style={style}
                aria-pressed={selected === desk}
                onClick={() => onSelect(selected === desk ? undefined : desk)}
              >
                {label}
              </button>
            ) : (
              <Link
                href={href}
                className="desk-chip"
                style={style}
                aria-current={desk && selected === desk ? "page" : undefined}
              >
                {label}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
