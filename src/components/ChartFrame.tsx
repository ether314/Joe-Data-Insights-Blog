"use client";

import { useRef, useState, type ReactNode, type SyntheticEvent } from "react";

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
        {children}
      </dialog>
    </div>
  );
}
