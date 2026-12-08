"use client";

import { Fragment, useCallback, useRef, type RefObject } from "react";
import { clampProgress, useScrollMotion } from "./motion";

/**
 * Brings each `.home-statement-word` inside `container` from faint to ink as the reader
 * scrolls past. When `frame` is sticky the words light across the pinned stretch;
 * otherwise they light while the text crosses the lower half of the screen.
 */
export function useWordLighting(
  containerRef: RefObject<HTMLElement | null>,
  frameRef: RefObject<HTMLElement | null>,
) {
  useScrollMotion(useCallback(() => {
    const container = containerRef.current;
    const frame = frameRef.current;
    if (!container || !frame) return;
    const words = Array.from(container.querySelectorAll<HTMLElement>(".home-statement-word"));
    let start = 0;
    let range = 1;
    let previous = -1;
    container.dataset.lighting = "";

    return {
      measure() {
        const top = container.getBoundingClientRect().top + window.scrollY;
        const viewport = window.innerHeight;
        const pinned = getComputedStyle(frame).position === "sticky";
        start = pinned ? top : top - viewport * 0.85;
        range = Math.max(1, pinned ? container.clientHeight - frame.offsetHeight : viewport * 0.55);
      },
      paint(scroll) {
        const progress = clampProgress((scroll - start) / range);
        if (progress === previous) return;
        previous = progress;
        words.forEach((word, index) => {
          const step = clampProgress(progress * words.length - index);
          word.style.setProperty("--word-progress", String(step * step * (3 - 2 * step)));
        });
      },
      cleanup() {
        delete container.dataset.lighting;
        for (const word of words) word.style.removeProperty("--word-progress");
      },
    };
  }, [containerRef, frameRef]));
}

/** The text split into words that `useWordLighting` can light one by one. */
export function LitWords({ text }: { text: string }) {
  return text.trim().split(/\s+/).map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="home-statement-word">
        {word}
        <span className="home-statement-ink" aria-hidden="true">{word}</span>
      </span>
    </Fragment>
  ));
}

/** The home page statement: pinned while its words light up. */
export function Statement({ text }: { text: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  useWordLighting(sectionRef, frameRef);

  return (
    <section ref={sectionRef} className="home-statement" aria-label="Approach">
      <div className="home-statement-frame" ref={frameRef}>
        <p>
          <LitWords text={text} />
        </p>
      </div>
    </section>
  );
}

/** A story chapter's opening line: same voice and lighting as the home statement, not pinned. */
export function StoryStatement({ text, empty }: { text: string; empty?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useWordLighting(ref, ref);

  return (
    <h3 ref={ref} className={empty ? "story-statement is-empty" : "story-statement"}>
      <LitWords text={text} />
    </h3>
  );
}
