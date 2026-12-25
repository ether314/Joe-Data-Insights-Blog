/** Fixed bar heights (percent), so the server and the browser draw the same picture. */
const BARS = [38, 52, 46, 64, 58, 72, 66, 84, 70, 78, 62, 90];
const GRIDLINES = [0, 1, 2, 3, 4];

/**
 * Holds a chart's place while its code loads. The height stays just under the
 * shortest dashboards, so the article below barely moves when the chart arrives.
 * The smoke test treats the label text, if still visible, as a chart that never loaded.
 */
export function ChartSkeleton() {
  return (
    <div
      data-chart-skeleton
      className="flex min-h-[42rem] w-full flex-col gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface-1)] p-4 sm:p-6"
    >
      <p className="text-sm text-[var(--text-muted)]">Loading interactive charts…</p>
      <div aria-hidden="true" className="relative flex-1">
        <div className="absolute inset-0 flex flex-col justify-between">
          {GRIDLINES.map((line) => (
            <span key={line} className="border-t border-[var(--chart-grid)]" />
          ))}
        </div>
        <div className="absolute inset-0 flex items-end gap-1.5 px-1 motion-safe:animate-pulse sm:gap-3">
          {BARS.map((height) => (
            <span
              key={height}
              className="flex-1 rounded-t bg-[var(--chart-muted)]/35"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
