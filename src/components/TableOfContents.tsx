"use client";

import { useEffect, useRef, useState } from "react";
import { activeHeadingIndex } from "@/lib/article";
import type { PostHeading } from "@/lib/markdown";

/** How far below the top of the screen a heading counts as the section being read. */
const READING_LINE = 120;

/**
 * The list of sections in a story. Below 1280px it is a collapsed "In this story" menu above the
 * text; from 1280px the menu hides and the sticky rail beside the story takes over (globals.css).
 */
export function TableOfContents({ headings }: { headings: PostHeading[] }) {
  const [active, setActive] = useState(-1);
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const update = () => {
      const tops = headings.map(
        ({ id }) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity,
      );
      setActive(activeHeadingIndex(tops, READING_LINE));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [headings]);

  // A choice in the phone menu closes it, so the article is back in view.
  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  const activeTitle = active >= 0 ? headings[active]?.text : undefined;

  return (
    <>
      <details
        ref={menuRef}
        className="group mx-auto mb-6 w-full max-w-[44rem] rounded-xl border border-[color:var(--line)] xl:hidden"
      >
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 [&::-webkit-details-marker]:hidden">
          <span className="flex min-w-0 flex-col">
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-[color:var(--text-strong)]">
              In this story
            </span>
            {activeTitle && (
              <span className="truncate text-sm text-[color:var(--text-muted)]">{activeTitle}</span>
            )}
          </span>
          <span
            aria-hidden="true"
            className="shrink-0 text-xl leading-none text-[color:var(--accent)] transition-transform group-open:rotate-45"
          >
            +
          </span>
        </summary>
        <ol className="space-y-1 border-t border-[color:var(--line)] px-2 py-2">
          {headings.map((heading, i) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                onClick={closeMenu}
                aria-current={i === active ? "location" : undefined}
                className="flex min-h-11 items-center border-l-2 border-[color:var(--line)] py-2 pl-3 pr-2 text-[0.9375rem] leading-snug text-[color:var(--text-muted)] hover:text-[color:var(--text)] aria-[current]:border-[color:var(--article-accent,var(--accent))] aria-[current]:font-semibold aria-[current]:text-[color:var(--text-strong)]"
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ol>
      </details>

      <div className="article-toc">
        <nav aria-labelledby="article-toc-title">
          <p id="article-toc-title" className="article-toc-title">
            In this story
          </p>
          <ol>
            {headings.map((heading, i) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`} aria-current={i === active ? "location" : undefined}>
                  {heading.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </>
  );
}
