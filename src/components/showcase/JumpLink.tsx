"use client";

import type { ReactNode } from "react";
import { useLenis } from "lenis/react";

/** An in-page link that glides to its #target with Lenis instead of jumping. */
export function JumpLink({ href, className, children }: { href: `#${string}`; className?: string; children: ReactNode }) {
  const lenis = useLenis();
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        const target = document.querySelector(href);
        if (!lenis || !target) return;
        event.preventDefault();
        lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
      }}
    >
      {children}
    </a>
  );
}
