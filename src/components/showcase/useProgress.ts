"use client";

import { useEffect, useRef } from "react";

/**
 * Calls `onProgress` with how far the page has scrolled through a tall element whose child is
 * `position: sticky`: 0 when its top meets the top of the viewport, 1 when its bottom meets the
 * bottom. Lenis drives the real window scroll, so the native scroll event is enough here, and it
 * still fires with reduced motion on (the steps must change even when nothing animates).
 */
export function useStickyProgress<T extends HTMLElement>(onProgress: (progress: number) => void) {
  const ref = useRef<T>(null);
  const callback = useRef(onProgress);
  callback.current = onProgress;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const progress = range > 0 ? -rect.top / range : rect.top < 0 ? 1 : 0;
      callback.current(Math.min(1, Math.max(0, progress)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return ref;
}

/** Scrolls the window so that a sticky track sits at `progress` (0–1), through Lenis when it is there. */
export function scrollToProgress(
  el: HTMLElement | null,
  progress: number,
  lenis?: { scrollTo: (target: number, options?: { duration?: number }) => void },
) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  const range = el.offsetHeight - window.innerHeight;
  const target = top + range * progress;
  if (lenis) lenis.scrollTo(target, { duration: 1.1 });
  else window.scrollTo({ top: target, behavior: "smooth" });
}
