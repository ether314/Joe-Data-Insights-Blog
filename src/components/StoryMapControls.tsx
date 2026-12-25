"use client";

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { clickAction, isRepeatTap, keyTarget, nearestPoint } from "@/lib/story-map.mjs";

type Selected = { href: string; title: string; desk: string; color: string };

const dotsIn = (root: Element | null) =>
  root ? Array.from(root.querySelectorAll<SVGAElement>("a.story-dot")) : [];

/** The dot under or nearest to a screen position. */
function dotAt(root: Element, x: number, y: number, reach: number) {
  const dots = dotsIn(root);
  const centers = dots.map((dot) => {
    const box = dot.querySelector("circle:last-of-type")!.getBoundingClientRect();
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  });
  return dots[nearestPoint(centers, x, y, reach)];
}

export function StoryMapControls({ children }: { children: ReactNode }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<SVGAElement | null>(null);
  // Where the pointer came down: a tap's click position may be nudged onto a neighbor's link.
  const pointerRef = useRef({ type: "", x: 0, y: 0 });
  const armedRef = useRef<{ dot: SVGAElement; x: number; y: number } | null>(null);
  const [selected, setSelected] = useState<Selected | null>(null);

  // One tab stop for the whole map; arrow keys move between stories.
  useEffect(() => {
    dotsIn(mapRef.current).forEach((dot, i) => dot.setAttribute("tabindex", i ? "-1" : "0"));
  }, []);

  const select = (dot: SVGAElement) => {
    if (activeRef.current === dot) return;
    activeRef.current?.removeAttribute("data-active");
    dot.setAttribute("data-active", "");
    activeRef.current = dot;
    setSelected({
      href: dot.getAttribute("href")!,
      title: dot.dataset.story!,
      desk: dot.dataset.desk!,
      color: getComputedStyle(dot).color,
    });
  };

  const storyDot = (target: EventTarget) =>
    (target as Element).closest<SVGAElement>("a.story-dot");

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const dot = storyDot(event.target) ?? dotAt(event.currentTarget, event.clientX, event.clientY, 14);
    event.currentTarget.style.cursor = dot ? "pointer" : "";
    if (dot) select(dot);
  };

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    const { type: pointerType, x, y } = pointerRef.current;
    pointerRef.current = { type: "", x: 0, y: 0 };
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<Element>("a");
    if (link && !link.classList.contains("story-dot")) return;
    const reach = pointerType === "mouse" ? 14 : 22;
    // A keyboard click has no position: take the link itself.
    const armed = armedRef.current;
    // Dots sit closer than a finger can repeat: a second tap near the first means the same story.
    const dot = isRepeatTap(pointerType, x, y, armed)
      ? armed!.dot
      : (storyDot(event.target) ??
        (pointerType ? dotAt(event.currentTarget, event.clientX, event.clientY, reach) : undefined));
    if (!dot) return;
    const href = dot.getAttribute("href")!;
    if (clickAction(pointerType, href, armed?.dot.getAttribute("href") ?? "") === "select") {
      event.preventDefault();
      armedRef.current = { dot, x, y };
      select(dot);
    } else if (dot !== link) {
      // The tap may have landed on a neighbor's link: do not follow that one.
      event.preventDefault();
      window.location.assign(href);
    }
  };

  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    const dot = storyDot(event.target);
    if (dot) select(dot);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const dot = storyDot(event.target);
    if (!dot || event.metaKey || event.ctrlKey || event.altKey) return;
    const dots = dotsIn(event.currentTarget);
    const next = keyTarget(event.key, dots.indexOf(dot), dots.length);
    if (next === null) return;
    event.preventDefault();
    dot.setAttribute("tabindex", "-1");
    dots[next].setAttribute("tabindex", "0");
    dots[next].focus();
  };

  return (
    <div>
      {/* A fixed height, sized for the longest title: if the box grew, the map would move under the pointer. */}
      <div className="flex h-36 flex-col justify-center overflow-hidden rounded-xl border border-white/10 bg-surface-1/80 px-4 py-3 sm:h-32">
        {selected ? (
          <a href={selected.href} data-story-readout className="group block">
            <span
              className="block text-xs font-semibold uppercase tracking-widest"
              style={{ color: selected.color }}
            >
              {selected.desk}
            </span>
            <span className="mt-1 line-clamp-4 font-serif text-base font-bold leading-snug text-white group-hover:underline sm:line-clamp-3 sm:text-lg">
              {selected.title} <span aria-hidden>→</span>
            </span>
          </a>
        ) : (
          <p className="text-sm text-slate-300">
            Each dot is one story, grouped by desk, newest at the center. Point at or tap a dot to
            find its title, then open it. With a keyboard, use the arrow keys.
          </p>
        )}
      </div>
      <div
        ref={mapRef}
        className="story-map mt-6"
        role="group"
        aria-label="Story map. With a keyboard, use the arrow keys to move between stories."
        onPointerMove={onPointerMove}
        onPointerDown={(event) => {
          pointerRef.current = { type: event.pointerType, x: event.pageX, y: event.pageY };
        }}
        onClick={onClick}
        onFocus={onFocus}
        onKeyDown={onKeyDown}
      >
        {children}
      </div>
    </div>
  );
}
