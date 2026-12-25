"use client";

import { useEffect, useRef } from "react";
import { readingProgress } from "@/lib/article";

/** A hairline at the top of the screen that fills as the reader moves through the story. */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = document.getElementById(targetId);
    const bar = barRef.current;
    if (!target || !bar) return;
    const update = () => {
      const { top, height } = target.getBoundingClientRect();
      bar.style.transform = `scaleX(${readingProgress(top, height, window.innerHeight)})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // Charts load after the page does, which changes how long the story is.
    const observer = new ResizeObserver(update);
    observer.observe(target);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [targetId]);

  return <div ref={barRef} className="reading-progress" aria-hidden />;
}
