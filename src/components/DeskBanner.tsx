import type { CSSProperties, ReactNode } from "react";

interface DeskBannerProps {
  /** The desk's color (a category token), or the site accent. */
  color: string;
  eyebrow: string;
  title: string;
  lede: string;
  count: number;
  countLabel: string;
  children?: ReactNode;
}

/** The masthead of the archive, desk and topics pages, drawn in the desk's color. */
export function DeskBanner({ color, eyebrow, title, lede, count, countLabel, children }: DeskBannerProps) {
  return (
    <div className="desk-banner text-white" style={{ "--desk": color } as CSSProperties}>
      <div className="site-container relative flex flex-wrap items-end justify-between gap-x-10 gap-y-4 py-9 sm:py-14">
        <div className="min-w-0 max-w-3xl">
          <p className="desk-eyebrow text-sm font-semibold uppercase tracking-widest">{eyebrow}</p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{lede}</p>
          {children}
        </div>
        <p className="flex items-baseline gap-2 sm:flex-col sm:items-end sm:gap-0">
          <span className="desk-banner-count">{count}</span>
          <span className="text-sm font-medium text-slate-300">{countLabel}</span>
        </p>
      </div>
    </div>
  );
}
