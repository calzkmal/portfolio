"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useLenis } from "lenis/react";
import type { ProjectShowcase } from "@/types";
import { HourScrubber, PipelineVisual } from "./seagis/PipelineVisual";
import { TrendVisual, YearScrubber } from "./seamon/TrendVisual";
import { scrollToProgress, useStickyProgress } from "./useProgress";

/** Where each floating photo sits around the title, and how fast it drifts against the scroll. */
const spots = [
  { left: "7%", top: "54%", w: "15vw", speed: 0.5 },
  { left: "70%", top: "10%", w: "8vw", speed: 0.9 },
  { left: "76%", top: "36%", w: "14vw", speed: 0.35 },
  { left: "14%", top: "14%", w: "9vw", speed: 0.75 },
  { left: "66%", top: "68%", w: "13vw", speed: 0.6 },
  { left: "22%", top: "76%", w: "10vw", speed: 1 },
];

/** Big title with photos drifting around it; the page darkens into the demo as it ends. */
function DemoIntro({ demo }: { demo: ProjectShowcase["demo"] }) {
  const photos = useRef<(HTMLElement | null)[]>([]);
  const track = useStickyProgress<HTMLElement>((progress) => {
    const el = track.current;
    if (!el) return;
    const motion = document.documentElement.classList.contains("motion");
    const dark = Math.min(1, Math.max(0, (progress - 0.55) / 0.4));
    el.style.setProperty("--dark", dark.toFixed(3));
    if (!motion) return;
    photos.current.forEach((photo, i) => {
      if (!photo) return;
      const drift = (0.5 - progress) * spots[i].speed * window.innerHeight * 0.9;
      photo.style.transform = `translate3d(0, ${drift.toFixed(1)}px, 0)`;
      photo.style.opacity = (1 - dark).toFixed(3);
    });
  });

  return (
    <section className="sc-demo-intro" id="demo" ref={track} data-tone="light">
      <div className="sc-demo-intro-pin">
        {demo.scatter.slice(0, spots.length).map((img, i) => (
          <figure
            key={img.src}
            className="sc-float"
            ref={(el) => {
              photos.current[i] = el;
            }}
            style={{ left: spots[i].left, top: spots[i].top, width: spots[i].w, aspectRatio: `${img.width} / ${img.height}` }}
          >
            <Image src={img.src} alt="" fill sizes="16vw" style={{ objectFit: "cover", objectPosition: img.position }} />
          </figure>
        ))}
        <h2 className="sc-display sc-demo-title">
          {demo.title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
      </div>
    </section>
  );
}

/**
 * The demo: copy on the left, a product frame on the right. Scrolling walks the steps; the chips
 * at the top of the frame jump straight to one.
 */
function DemoStage({ demo, url }: { demo: ProjectShowcase["demo"]; url?: string }) {
  const lenis = useLenis();
  const { steps } = demo;
  const slots = steps.length + 1;
  const [step, setStep] = useState(-1);
  const track = useStickyProgress<HTMLElement>((progress) => {
    setStep(Math.min(steps.length - 1, Math.floor(progress * slots) - 1));
    // The playhead moves every frame, so it is written straight to the DOM instead of through state.
    const head = track.current?.querySelector<HTMLElement>(".pv-scrub-head");
    if (head) head.style.left = `${(progress * 100).toFixed(2)}%`;
  });

  const go = (index: number) => scrollToProgress(track.current, (index + 1.5) / slots, lenis);

  return (
    <section
      className="sc-demo"
      ref={track}
      style={{ "--count": slots } as React.CSSProperties}
      data-tone="dark"
      aria-label="Demo"
    >
      <div className="sc-demo-pin">
        <div className="sc-demo-copy">
          <div className="sc-demo-panel" data-active={step === -1 || undefined} aria-hidden={step !== -1}>
            <h3 className="sc-demo-head">{demo.title.join(" ")}</h3>
            <p>{demo.intro}</p>
          </div>
          {steps.map((s, i) => (
            <div key={s.title} className="sc-demo-panel" data-active={step === i || undefined} aria-hidden={step !== i}>
              <p className="sc-demo-index">
                Step {i + 1} of {steps.length}
              </p>
              <h3 className="sc-demo-head">{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>

        <div className="sc-demo-stage">
          <div className="sc-frame">
            <div className="sc-frame-bar">
              <div className="sc-chips" role="group" aria-label="Pipeline steps">
                {steps.map((s, i) => (
                  <button
                    key={s.chip}
                    type="button"
                    aria-pressed={step === i}
                    data-done={step > i || undefined}
                    onClick={() => go(i)}
                  >
                    {s.chip}
                  </button>
                ))}
              </div>
            </div>
            {demo.visual === "seagis-pipeline" && (
              <>
                <PipelineVisual step={step} appScreen={demo.appScreen} />
                <HourScrubber />
              </>
            )}
            {demo.visual === "seamon-trend" && (
              <>
                <TrendVisual step={step} appScreen={demo.appScreen} url={url} />
                <YearScrubber />
              </>
            )}
          </div>
          <p className="sc-frame-note">{demo.note}</p>
        </div>
      </div>
    </section>
  );
}

export function DemoSection({ demo, url }: { demo: ProjectShowcase["demo"]; url?: string }) {
  return (
    <>
      <DemoIntro demo={demo} />
      <DemoStage demo={demo} url={url} />
    </>
  );
}
