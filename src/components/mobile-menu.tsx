"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The phone menu: a native <details> disclosure, so it opens with Enter or Space and works before
 * (or without) JavaScript. Script only adds the niceties: Escape closes it and puts focus back on
 * the Menu button, and following a link or clicking outside closes it.
 */
export function MobileMenu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = ref.current;
    if (!details) return;
    const summary = details.querySelector("summary");

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && details!.open) {
        details!.open = false;
        summary?.focus();
      }
    }
    function onClick(event: MouseEvent) {
      if (!details!.open) return;
      const target = event.target as Node;
      const inside = details!.contains(target);
      const onLink = target instanceof Element && target.closest("a");
      if (!inside || (inside && onLink)) details!.open = false;
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <details ref={ref} className="group md:hidden">
      <summary className="inline-flex list-none [&::-webkit-details-marker]:hidden min-h-11 min-w-11 cursor-pointer select-none items-center gap-2 rounded-full border border-ink px-4 font-semibold text-ink hover:bg-wash">
        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="group-open:hidden">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="hidden group-open:block">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
        Menu
      </summary>
      {children}
    </details>
  );
}
