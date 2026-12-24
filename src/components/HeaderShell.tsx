"use client";

import { useEffect, useState, type ReactNode } from "react";

/** The sticky header bar; marks itself once the page is scrolled so the glass firms up. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="site-header sticky top-0 z-50 text-white" data-scrolled={scrolled}>
      {children}
    </header>
  );
}
