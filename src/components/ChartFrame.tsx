"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode, type SyntheticEvent } from "react";
import { FigureContext } from "@/components/figure-context";
import { PHONE_MEDIA_QUERY } from "@/lib/category-axis";

/** The shortest chart worth fitting to the first screen (320px) plus the gap under it. */
const MIN_CHART_PX = 332;

function subscribePhone(onChange: () => void) {
  const media = window.matchMedia(PHONE_MEDIA_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function isPhone() {
  return window.matchMedia(PHONE_MEDIA_QUERY).matches;
}

function notPhone() {
  return false;
}

/**
 * The frame around an article's figure. "Expand" turns the same <dialog> modal, so the chart
 * is never remounted and keeps its filters and selections. The browser handles Escape and
 * makes the rest of the page inert.
 */
export function ChartFrame({ label, children }: { label: string; children: ReactNode }) {
  const holderRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const phone = useSyncExternalStore(subscribePhone, isPhone, notPhone);
  // The charts narrow their label columns only while this figure fills a phone screen.
  const narrow = expanded && phone;
  const figure = useMemo(() => ({ narrow }), [narrow]);

  // In the expanded view, tell each chart box how far down the screen it starts, so that it can end
  // above the bottom edge. A box that starts too low for that keeps the CSS default and is scrolled to.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!expanded || !dialog) return;
    const boxes = () => dialog.querySelectorAll<HTMLElement>("div:has(> .recharts-responsive-container)");
    let frame = 0;
    function fit() {
      frame = 0;
      for (const box of boxes()) {
        const top = Math.round(box.getBoundingClientRect().top - dialog!.getBoundingClientRect().top + dialog!.scrollTop);
        if (dialog!.clientHeight - top >= MIN_CHART_PX) box.style.setProperty("--chart-top", `${top}px`);
        else box.style.removeProperty("--chart-top");
      }
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(fit);
    };
    // A dashboard's tabs and filters swap charts in and out.
    const observer = new MutationObserver(schedule);
    observer.observe(dialog, { childList: true, subtree: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      for (const box of boxes()) box.style.removeProperty("--chart-top");
    };
  }, [expanded]);

  function toggle() {
    const dialog = dialogRef.current;
    const holder = holderRef.current;
    if (!dialog || !holder) return;
    if (dialog.matches(":modal")) {
      dialog.close();
      return;
    }
    // Hold the figure's place so the page does not jump while it is out of the flow.
    holder.style.minHeight = `${holder.offsetHeight}px`;
    dialog.showModal();
    setExpanded(true);
    buttonRef.current?.focus();
  }

  function handleClose(event: SyntheticEvent<HTMLDialogElement>) {
    // A dialog inside a chart must not collapse the frame around it.
    if (event.target !== dialogRef.current) return;
    setExpanded(false);
    if (holderRef.current) holderRef.current.style.minHeight = "";
    buttonRef.current?.focus({ preventScroll: true });
  }

  return (
    <div ref={holderRef}>
      <dialog
        ref={dialogRef}
        className="chart-frame"
        role={expanded ? "dialog" : "group"}
        aria-label={`Figure: ${label}`}
        onClose={handleClose}
      >
        <div className="chart-frame-bar">
          <button
            ref={buttonRef}
            type="button"
            className="chart-frame-button"
            aria-label={expanded ? "Close full screen figure" : "Expand figure to full screen"}
            aria-haspopup={expanded ? undefined : "dialog"}
            onClick={toggle}
          >
            <span aria-hidden>{expanded ? "✕" : "⤢"}</span>
            {expanded ? "Close" : "Expand"}
          </button>
        </div>
        <FigureContext.Provider value={figure}>{children}</FigureContext.Provider>
      </dialog>
    </div>
  );
}
