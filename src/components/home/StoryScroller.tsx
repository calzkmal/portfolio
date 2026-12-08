"use client";

import { useCallback, useRef, type ReactNode } from "react";
import { clampProgress, useScrollMotion } from "./motion";

/**
 * One project told as a horizontal story. On wide screens the project pins to the
 * viewport and the vertical Lenis scroll slides its chapter cards sideways, the way
 * lenis.dev's showcase does; each card brightens as it reaches the reading area.
 * On phones and with reduced motion nothing pins:
 * the cards sit in a row the reader swipes through.
 */
export function StoryScroller({
  head,
  children,
}: {
  head: ReactNode;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);

  useScrollMotion(useCallback(() => {
    const root = rootRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!root || !viewport || !track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const wide = window.matchMedia("(min-width: 721px)");

    let active = false;
    let top = 0;
    let distance = 0;
    let width = 1;
    let lefts: number[] = [];
    let previousX = NaN;

    const reset = () => {
      delete root.dataset.pinned;
      root.style.removeProperty("height");
      track.style.removeProperty("transform");
      for (const card of cards) card.style.removeProperty("--card-in");
      previousX = NaN;
    };

    return {
      measure() {
        active = wide.matches;
        if (!active) return reset();
        root.dataset.pinned = "";
        track.style.transform = "none";
        width = viewport.clientWidth;
        distance = Math.max(0, track.scrollWidth - width);
        lefts = cards.map((card) => card.offsetLeft);
        root.style.height = `${window.innerHeight + distance}px`;
        top = root.getBoundingClientRect().top + window.scrollY;
        previousX = NaN;
      },
      paint(scroll) {
        if (!active) return;
        const progress = distance ? clampProgress((scroll - top) / distance) : 1;
        const x = -progress * distance;
        if (x === previousX) return;
        previousX = x;
        track.style.transform = `translate3d(${x}px, 0, 0)`;

        cards.forEach((card, i) => {
          const left = lefts[i] + x;
          // 0 while the card waits at the right edge, 1 once it is well inside the frame.
          const enter = clampProgress((width - left) / (width * 0.45));
          card.style.setProperty("--card-in", (enter * enter * (3 - 2 * enter)).toFixed(3));
        });
      },
      cleanup: reset,
    };
  }, []));

  return (
    <article className="story" ref={rootRef}>
      <div className="story-pin">
        <header className="story-head">{head}</header>
        <div className="story-viewport" ref={viewportRef}>
          <ol className="story-track" ref={trackRef}>
            {children}
          </ol>
        </div>
      </div>
    </article>
  );
}
