"use client";

import { useCallback, useRef, type ReactNode } from "react";
import { clampProgress, useScrollMotion } from "./motion";

/**
 * The home page's projects as one deck of cards, like lenis.dev's hero.
 * The section pins to the viewport; each step of the scroll brings the next card up from
 * below (from the right on phones), landing on the pile a little lower and to the right of the one before, while the pile
 * slides left so the newest card stays in view. Older cards fade out past the third.
 * The text beside the deck follows the card on top.
 * With reduced motion nothing pins: the cards sit in a plain grid.
 */
export function DeckScroller({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLOListElement>(null);
  const asideRef = useRef<HTMLDivElement>(null);

  useScrollMotion(
    useCallback(() => {
      const root = rootRef.current;
      const deck = deckRef.current;
      const aside = asideRef.current;
      if (!root || !deck || !aside) return;
      const cards = Array.from(deck.children) as HTMLElement[];
      const infos = Array.from(aside.querySelectorAll<HTMLElement>("[data-deck-info]"));
      const last = cards.length - 1;

      let top = 0;
      let step = 1;
      let gap = 0;
      let drop = 0;
      let rise = 0;
      let narrow = false;
      let base = 0;
      let active = -1;

      const reset = () => {
        delete root.dataset.pinned;
        root.style.removeProperty("height");
        for (const card of cards) {
          card.style.removeProperty("transform");
          card.style.removeProperty("opacity");
          card.style.removeProperty("z-index");
        }
        for (const info of infos) delete info.dataset.active;
        active = -1;
      };

      return {
        measure() {
          root.dataset.pinned = "";
          const vh = window.innerHeight;
          const width = cards[0]?.offsetWidth ?? 300;
          const room = deck.clientWidth;
          narrow = window.matchMedia("(max-width: 820px)").matches;
          step = vh * (narrow ? 0.55 : 0.6);
          gap = width * (narrow ? 0.16 : 0.34);
          drop = narrow ? 14 : 30;
          // Phones: the next card slides in from the right, clear of the text under the deck.
          rise = narrow ? window.innerWidth : vh;
          // The card on top sits far enough right for three older ones to peek out on its left.
          base = Math.max(0, Math.min(gap * 3, room - width));
          root.style.height = `${vh + step * last}px`;
          top = root.getBoundingClientRect().top + window.scrollY;
          active = -1;
        },
        paint(scroll) {
          const p = clampProgress((scroll - top) / (step * last || 1)) * last;
          cards.forEach((card, i) => {
            const d = i - p;
            const x = base + (d > 0 && narrow ? d * rise : d * gap);
            const y = d <= 0 || narrow ? d * drop : d * rise;
            const fade = clampProgress((d + 3.4) / 1);
            card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
            card.style.opacity = fade.toFixed(3);
            card.style.zIndex = String(i + 1);
          });
          const now = Math.min(last, Math.max(0, Math.round(p)));
          if (now !== active) {
            infos.forEach((info, i) => info.toggleAttribute("data-active", i === now));
            active = now;
          }
        },
        cleanup: reset,
      };
    }, []),
  );

  return (
    <section id="projects" className="deck" ref={rootRef}>
      <div className="deck-pin">
        <ol className="deck-cards" ref={deckRef}>
          {children}
        </ol>
        <div className="deck-aside" ref={asideRef}>
          {aside}
        </div>
      </div>
    </section>
  );
}
