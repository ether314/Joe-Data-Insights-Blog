"use client";

import { useContext, type ComponentProps, type SVGProps } from "react";
import { YAxis } from "recharts";
import { CategoryYAxis } from "@/components/CategoryYAxis";
import { FigureContext } from "@/components/figure-context";
import { labelCharsPerLine, narrowCategoryAxisWidth, NARROW_CATEGORY_AXIS_PX, wrapCategoryLabel } from "@/lib/category-axis";

type BaseYAxisProps = ComponentProps<typeof YAxis>;

/** A Recharts YAxis with type "category" (the row labels of a bar chart). Same props as YAxis. */
export type CategoryYAxisProps = Omit<BaseYAxisProps, "type"> & { type?: "category" };

/** Fallback for the label size when the tick gives none, Recharts' own default. */
const DEFAULT_FONT_SIZE = 12;
/** Recharts' own default fill for an axis tick. */
const DEFAULT_FILL = "#666";

/**
 * The label row of a figure. In an expanded figure on a phone the column is narrowed to
 * NARROW_CATEGORY_AXIS_PX and each label wraps onto as many lines as it needs, so it is never cut
 * off. Everywhere else it renders exactly as a plain YAxis. Charts import this in place of
 * `<CategoryYAxis type="category">`.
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
  const fontSize = typeof style.fontSize === "number" ? style.fontSize : Number(style.fontSize) || DEFAULT_FONT_SIZE;
  props.width = axisWidth;
  props.tick = (
    <WrappedTick style={style} maxChars={labelCharsPerLine(axisWidth, fontSize)} fontSize={fontSize} />
  );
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
  fontSize: number;
};

/** A category tick that wraps its label onto several lines, each centered on the tick. */
function WrappedTick({ x = 0, y = 0, payload, style, maxChars, fontSize }: WrappedTickProps) {
  const lines = wrapCategoryLabel(String(payload?.value ?? ""), maxChars);
  const lineHeight = fontSize * 1.2;
  // Center the block on the tick: the first line's baseline sits half the block above it.
  const firstDy = -((lines.length - 1) * lineHeight) / 2 + fontSize * 0.355;
  return (
    <text x={x} y={y} textAnchor="end" {...style} fill={style.fill ?? DEFAULT_FILL}>
      {lines.map((line, i) => (
        <tspan key={i} x={x} dy={i === 0 ? firstDy : lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
}
