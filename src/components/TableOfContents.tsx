"use client";

import { useEffect, useState } from "react";
import { activeHeadingIndex } from "@/lib/article";
import type { PostHeading } from "@/lib/markdown";

/** How far below the top of the screen a heading counts as the section being read. */
const READING_LINE = 120;

/** The sticky list of sections beside the story on wide screens. */
export function TableOfContents({ headings }: { headings: PostHeading[] }) {
  const [active, setActive] = useState(-1);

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

  return (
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
  );
}
