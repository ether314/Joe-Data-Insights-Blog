import { createContext } from "react";

/**
 * Set by ChartFrame for the charts inside a figure. `narrow` is true only while the figure is
 * expanded full screen on a phone-width viewport, so the charts can narrow their label columns
 * there and nowhere else.
 */
export const FigureContext = createContext<{ narrow: boolean }>({ narrow: false });
