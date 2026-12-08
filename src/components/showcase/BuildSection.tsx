"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectShowcase, ShowcaseBuildKind } from "@/types";
import { useStickyProgress } from "./useProgress";

const icons: Record<ShowcaseBuildKind, React.ReactNode[]> = {
  problem: [
    <svg key="p" viewBox="0 0 48 48" aria-hidden="true"><path d="M4 30c5 0 5-4 10-4s5 4 10 4 5-4 10-4 5 4 10 4" /><path d="M4 38c5 0 5-4 10-4s5 4 10 4 5-4 10-4 5 4 10 4" /><path d="M24 6v12" /><circle cx="24" cy="22" r="1.2" /></svg>,
  ],
  statement: [
    <svg key="s" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="16" /><circle cx="24" cy="24" r="9" /><circle cx="24" cy="24" r="2" /></svg>,
  ],
  work: [
    <svg key="w1" viewBox="0 0 48 48" aria-hidden="true"><path d="M12 6h17l7 7v29H12z" /><path d="M18 22h12M18 28h12M18 34h7" /></svg>,
    <svg key="w2" viewBox="0 0 48 48" aria-hidden="true"><path d="M16 12l-9 12 9 12M32 12l9 12-9 12" /><path d="M20 26l3 3 6-8" /></svg>,
    <svg key="w3" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17" /><path d="M24 13v11l7 5" /></svg>,
  ],
  stack: [
    <svg key="t" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 7l18 9-18 9-18-9z" /><path d="M6 24l18 9 18-9" /><path d="M6 32l18 9 18-9" /></svg>,
  ],
};

/**
 * "The build": big title, then a row of cards (problem, statement, what I did, tech stack) that
 * slides sideways while the section is pinned. On narrow screens the row scrolls by touch instead.
 */
export function BuildSection({ build }: { build: ProjectShowcase["build"] }) {
  const row = useRef<HTMLOListElement>(null);
  const [distance, setDistance] = useState(0);
  const distanceRef = useRef(0);
  distanceRef.current = distance;

  // How far the row has to travel: its overflow past the viewport. Zero turns the pin off.
  useEffect(() => {
    const measure = () => {
      const el = row.current;
      if (!el) return;
      const pinned = window.matchMedia("(min-width: 821px)").matches && document.documentElement.classList.contains("motion");
      setDistance(pinned ? Math.max(0, el.scrollWidth - el.clientWidth) : 0);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (row.current) observer.observe(row.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const track = useStickyProgress<HTMLElement>((progress) => {
    const d = distanceRef.current;
    if (row.current) row.current.style.transform = d ? `translate3d(${(-progress * d).toFixed(1)}px, 0, 0)` : "";
  });

  let workIndex = 0;

  return (
    <section
      className="sc-build"
      id="build"
      ref={track}
      data-tone="dark"
      data-pinned={distance > 0 || undefined}
      style={{ "--travel": `${distance}px` } as React.CSSProperties}
    >
      <div className="sc-build-pin">
        <h2 className="sc-display sc-build-title">{build.title}</h2>
        <ol className="sc-build-row" ref={row}>
          {build.cards.map((card, i) => {
            const set = icons[card.kind];
            const icon = card.kind === "work" ? set[workIndex++ % set.length] : set[0];
            return (
              <li key={card.title} className="sc-card" data-kind={card.kind}>
                <div className="sc-card-art">{icon}</div>
                <p className="sc-card-kicker">{String(i + 1).padStart(2, "0")}</p>
                <h3>{card.title}</h3>
                {card.text && <p className="sc-card-text">{card.text}</p>}
                {card.items && (
                  <ul className="sc-card-chips">
                    {card.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                <p className="sc-card-foot">
                  <span>{card.footer}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M6 3.5l4.5 4.5L6 12.5" />
                  </svg>
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
