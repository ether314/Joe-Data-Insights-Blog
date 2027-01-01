"use client";

import { useContext, useLayoutEffect, useState, type ComponentProps, type SVGProps } from "react";
import { usePlotArea, useYAxisDomain, YAxis } from "recharts";
import { FigureContext } from "@/components/figure-context";
import {
  labelCharsPerLine,
  labelColumnPx,
  labelsFitRows,
  narrowCategoryAxisWidth,
  NARROW_CATEGORY_AXIS_PX,
  wrapCategoryLabel,
} from "@/lib/category-axis";

type BaseYAxisProps = ComponentProps<typeof YAxis>;

/** A Recharts YAxis with type "category" (the row labels of a bar chart). Same props as YAxis. */
export type CategoryYAxisProps = Omit<BaseYAxisProps, "type"> & { type?: "category" };

/**
 * The size a tick label is drawn at on the site: charts.css sets 12px on axis tick values, which
 * overrides the dashboards' 11px. Labels are measured at this size so a wrapped line fits.
 */
const TICK_FONT_PX = 12;
const LINE_HEIGHT_PX = TICK_FONT_PX * 1.2;
/** Recharts' own default fill for an axis tick. */
const DEFAULT_FILL = "#666";

/**
 * The label row of a figure. In an expanded figure on a phone the column is narrowed to
 * NARROW_CATEGORY_AXIS_PX and labels wrap, but only while the wrapped lines fit their rows: a chart
 * too dense for that keeps its own width and ticks, so neighboring labels never print over each
 * other. Everywhere else it renders exactly as a plain YAxis. Charts import this in place of
 * `<YAxis type="category">`.
 */
export function CategoryYAxis({ width, tick, ...rest }: CategoryYAxisProps) {
  const { narrow } = useContext(FigureContext);
  const [fits, setFits] = useState(false);
  const style = (tick ?? {}) as SVGProps<SVGTextElement>;
  // Only a plain tick style (or none) can be replaced by the wrapping label; a custom tick is kept as it is.
  const canWrap = narrow && typeof width === "number" && width > NARROW_CATEGORY_AXIS_PX && isPlainStyle(tick);

  const props: BaseYAxisProps = { ...rest, type: "category" };
  if (width !== undefined) props.width = width;
  if (tick !== undefined) props.tick = tick;

  if (!canWrap) return <YAxis {...props} />;

  const axisWidth = narrowCategoryAxisWidth(width);
  const wrap = (label: string) =>
    wrapCategoryLabel(
      label,
      labelCharsPerLine(axisWidth, TICK_FONT_PX),
      (word) => measureLabel(word, style.fontWeight) <= labelColumnPx(axisWidth),
    );
  if (fits) {
    props.width = axisWidth;
    props.tick = <WrappedTick style={style} wrap={wrap} />;
  }
  return (
    <>
      <RowFit yAxisId={rest.yAxisId} wrap={wrap} onChange={setFits} />
      <YAxis {...props} />
    </>
  );
}

type RowFitProps = {
  yAxisId: BaseYAxisProps["yAxisId"];
  wrap: (label: string) => string[];
  onChange: (fits: boolean) => void;
};

/**
 * Reports whether every wrapped label fits its row. Neither the plot's height nor the list of
 * categories depends on the label column's width, so the answer does not flip once applied. It is
 * its own component so that reading the chart re-renders the axis only when the answer changes.
 */
function RowFit({ yAxisId, wrap, onChange }: RowFitProps) {
  const plot = usePlotArea();
  const labels = useYAxisDomain(yAxisId);
  const fits =
    plot !== undefined &&
    labels !== undefined &&
    labels.length > 0 &&
    labelsFitRows(
      labels.map((label) => wrap(String(label)).length),
      plot.height,
      LINE_HEIGHT_PX,
    );
  useLayoutEffect(() => onChange(fits), [fits, onChange]);
  return null;
}

/** The width a label is drawn at, in the site's font. Called in the browser only. */
function measureLabel(text: string, fontWeight: SVGProps<SVGTextElement>["fontWeight"]): number {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return Infinity;
  context.font = `${fontWeight ?? 400} ${TICK_FONT_PX}px ${getComputedStyle(document.body).fontFamily}`;
  return context.measureText(text).width;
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
  wrap: (label: string) => string[];
};

/** A category tick that wraps its label onto several lines, each centered on the tick. */
function WrappedTick({ x = 0, y = 0, payload, style, wrap }: WrappedTickProps) {
  const lines = wrap(String(payload?.value ?? ""));
  // Center the block on the tick: the first line's baseline sits half the block above it.
  const firstDy = -((lines.length - 1) * LINE_HEIGHT_PX) / 2 + TICK_FONT_PX * 0.355;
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
        <tspan key={i} x={x} dy={i === 0 ? firstDy : LINE_HEIGHT_PX}>
          {line}
        </tspan>
      ))}
    </text>
  );
}
