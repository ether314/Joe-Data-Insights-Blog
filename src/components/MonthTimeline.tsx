import { monthAbbr, monthName } from "@/lib/archive";

interface MonthTimelineProps {
  months: { month: string; count: number }[];
  selected?: string;
  onSelect: (month: string | undefined) => void;
}

/** Stories published per month. A bar filters the grid to its month. */
export function MonthTimeline({ months, selected, onSelect }: MonthTimelineProps) {
  const most = Math.max(1, ...months.map(({ count }) => count));

  return (
    <div className="month-timeline" role="group" aria-label="Filter by month">
      {months.map(({ month, count }) => {
        const pressed = selected === month;
        return (
          <button
            key={month}
            type="button"
            className="month-button"
            data-month={month}
            aria-pressed={pressed}
            aria-label={`${monthName(month)}: ${count} ${count === 1 ? "story" : "stories"}`}
            disabled={count === 0 && !pressed}
            onClick={() => onSelect(pressed ? undefined : month)}
          >
            <span className="month-count">{count}</span>
            <span className="month-track">
              {/* A month with any story keeps a visible sliver beside a very busy one. */}
              <span className="month-bar" style={{ height: count ? `max(3px, ${(count / most) * 100}%)` : 0 }} />
            </span>
            <span className="text-xs font-semibold">{monthAbbr(month)}</span>
            <span className="text-[11px] text-slate-500">{month.slice(0, 4)}</span>
          </button>
        );
      })}
    </div>
  );
}
