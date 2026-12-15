"use client";

import { useRef } from "react";
import type { ProjectShowcase } from "@/types";
import { useStickyProgress } from "./useProgress";
import { SweepText, sweepCount } from "./SweepText";

/**
 * The last dark screen, after Team USA's closing line: one sentence pinned in the middle that
 * sweeps in letter by letter, then the button fades up under it.
 */
export function Closing({ closing }: { closing: ProjectShowcase["closing"] }) {
  const line = useRef<HTMLParagraphElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);

  const track = useStickyProgress<HTMLElement>((progress) => {
    if (!document.documentElement.classList.contains("motion")) return;
    const lit = Math.min(1, progress / 0.7);
    const show = Math.min(1, Math.max(0, (progress - 0.7) / 0.15));
    line.current?.style.setProperty("--lit", lit.toFixed(3));
    if (cta.current) {
      cta.current.style.opacity = show.toFixed(3);
      cta.current.style.transform = `translate3d(0, ${((1 - show) * 16).toFixed(1)}px, 0)`;
    }
  });

  return (
    <section className="sc-closing" id="closing" ref={track} data-tone="dark">
      <div className="sc-closing-pin">
        <p className="sc-statement sc-closing-line" ref={line} style={{ "--n": sweepCount(closing.statement) } as React.CSSProperties}>
          <SweepText text={closing.statement} />
        </p>
        <a
          className="sc-closing-cta"
          href={closing.cta.href}
          ref={cta}
          {...(closing.cta.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {closing.cta.label}
        </a>
      </div>
    </section>
  );
}
