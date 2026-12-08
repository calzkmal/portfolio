"use client";

import { useRef } from "react";
import { useStickyProgress } from "./useProgress";
import { SweepText, sweepCount } from "./SweepText";

/**
 * Large statements, pinned one after another. Each colours in letter by letter with the scroll,
 * from dim grey to white with an accent glow at the head, then lifts away for the next. Without motion they simply
 * stack, fully white.
 */
export function Statements({ statements }: { statements: string[] }) {
  const items = useRef<(HTMLParagraphElement | null)[]>([]);
  const count = statements.length;

  const track = useStickyProgress<HTMLElement>((progress) => {
    // Reduced motion: the CSS stacks the statements fully lit, so leave them alone.
    if (!document.documentElement.classList.contains("motion")) return;
    items.current.forEach((el, i) => {
      if (!el) return;
      const local = progress * count - i;
      // Colour the letters over the first 70% of the slot, hold, then lift away (not the last one).
      const lit = Math.min(1, Math.max(0, local / 0.7));
      const leave = i < count - 1 ? Math.min(1, Math.max(0, (local - 0.82) / 0.18)) : 0;
      const enter = i > 0 ? Math.min(1, Math.max(0, (local + 0.18) / 0.18)) : 1;
      el.style.setProperty("--lit", lit.toFixed(3));
      el.style.opacity = (enter * (1 - leave)).toFixed(3);
      el.style.transform = `translate3d(0, ${((1 - enter) * 40 - leave * 40).toFixed(1)}px, 0)`;
    });
  });

  return (
    <section className="sc-statements" ref={track} style={{ "--count": count } as React.CSSProperties} data-tone="dark">
      <div className="sc-statements-pin">
        {statements.map((text, i) => {
          return (
            <p
              key={text}
              className="sc-statement"
              ref={(el) => {
                items.current[i] = el;
              }}
              style={{ "--n": sweepCount(text) } as React.CSSProperties}
            >
              <SweepText text={text} />
            </p>
          );
        })}
      </div>
    </section>
  );
}
