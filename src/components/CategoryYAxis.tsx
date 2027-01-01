"use client";

import { useContext, type ComponentProps, type SVGProps } from "react";
import { YAxis } from "recharts";
import { FigureContext } from "@/components/figure-context";
import { labelCharsPerLine, narrowCategoryAxisWidth, NARROW_CATEGORY_AXIS_PX, wrapCategoryLabel } from "@/lib/category-axis";

type BaseYAxisProps = ComponentProps<typeof YAxis>;

/** A Recharts YAxis with type "category" (the row labels of a bar chart). Same props as YAxis. */
export type CategoryYAxisProps = Omit<BaseYAxisProps, "type"> & { type?: "category" };

/**
 * The size a tick label is drawn at on the site: charts.css sets 12px on axis tick values, which
 * overrides the dashboards' 11px. Labels are measured at this size so a wrapped line fits.
 */
const TICK_FONT_PX = 12;
/** Recharts' own default fill for an axis tick. */
const DEFAULT_FILL = "#666";

/**
 * The label row of a figure. In an expanded figure on a phone the column is narrowed to
 * NARROW_CATEGORY_AXIS_PX and each label wraps onto as many lines as it needs, so it is never cut
 * off. Everywhere else it renders exactly as a plain YAxis. Charts import this in place of
 * `<YAxis type="category">`.
 */
export function CategoryYAxis({ width, tick, ...rest }: CategoryYAxisProps) {
  const { narrow } = useContext(FigureContext);
  const style = (tick ?? {}) as SVGProps<SVGTextElement>;
  // Only a plain tick style (or none) can be replaced by the wrapping label; a custom tick is kept as it is.
  const canWrap = narrow && typeof width === "number" && width > NARROW_CATEGORY_AXIS_PX && isPlainStyle(tick);

  const props: BaseYAxisProps = { ...rest, type: "category" };
  if (width !== undefined) props.width = width;
  if (tick !== undefined) props.tick = tick;

  if (!canWrap) return <YAxis {...props} />;

  const axisWidth = narrowCategoryAxisWidth(width);
  props.width = axisWidth;
  props.tick = <WrappedTick style={style} maxChars={labelCharsPerLine(axisWidth, TICK_FONT_PX)} />;
  return <YAxis {...props} />;
}

function isPlainStyle(tick: unknown): boolean {
  return tick === undefined || (typeof tick === "object" && tick !== null && !("type" in tick) && !("props" in tick));
}

type WrappedTickProps = {
  /** Set by Recharts for each tick. */
  x?: number;
  y?: number;
  payload?: { value?: unknown };
  style: SVGProps<SVGTextElement>;
  maxChars: number;
};

/** A category tick that wraps its label onto several lines, each centered on the tick. */
function WrappedTick({ x = 0, y = 0, payload, style, maxChars }: WrappedTickProps) {
  const lines = wrapCategoryLabel(String(payload?.value ?? ""), maxChars);
  const lineHeight = TICK_FONT_PX * 1.2;
  // Center the block on the tick: the first line's baseline sits half the block above it.
  const firstDy = -((lines.length - 1) * lineHeight) / 2 + TICK_FONT_PX * 0.355;
  // The class names are the ones Recharts gives a tick, so charts.css styles the label the same way.
  return (
    <text
      x={x}
      y={y}
      textAnchor="end"
      {...style}
      className="recharts-text recharts-cartesian-axis-tick-value"
      fill={style.fill ?? DEFAULT_FILL}
    >
      {lines.map((line, i) => (
        <tspan key={i} x={x} dy={i === 0 ? firstDy : lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
}
