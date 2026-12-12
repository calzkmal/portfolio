"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, CodeXml, FileText, Layers, Target, Waves, type LucideIcon } from "lucide-react";
import type { ProjectShowcase, ShowcaseBuildKind } from "@/types";
import { useStickyProgress } from "./useProgress";

const icons: Record<ShowcaseBuildKind, LucideIcon[]> = {
  problem: [Waves],
  statement: [Target],
  work: [FileText, CodeXml, Clock],
  stack: [Layers],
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
          {build.cards.map((card) => {
            const set = icons[card.kind];
            const Icon = card.kind === "work" ? set[workIndex++ % set.length] : set[0];
            return (
              <li key={card.title} className="sc-card" data-kind={card.kind}>
                <div className="sc-card-art">
                  <Icon aria-hidden="true" strokeWidth={1.5} />
                </div>
                <h3>{card.title}</h3>
                {card.text && <p className="sc-card-text">{card.text}</p>}
                {card.items && (
                  <ul className="sc-card-chips">
                    {card.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
