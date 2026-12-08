"use client";

import Image from "next/image";
import { useState } from "react";
import { useLenis } from "lenis/react";
import type { ProjectShowcase } from "@/types";
import { Phone } from "./Phone";
import { scrollToProgress, useStickyProgress } from "./useProgress";

/** Tilt of the phone for each screen, so the switch reads as a new card being dealt. */
const tilts = [-4, 3, -2.5, 4, -3.5, 2.5];

/**
 * "Meet …": the big title pinned at the top, the phone tilted over it, the list of screens on
 * the left and a field photo with its caption on the right. Scrolling deals the next screen.
 */
export function MeetSection({ meet }: { meet: ProjectShowcase["meet"] }) {
  const lenis = useLenis();
  const { screens } = meet;
  const [active, setActive] = useState(0);

  const track = useStickyProgress<HTMLElement>((progress) => {
    setActive(Math.min(screens.length - 1, Math.floor(progress * screens.length)));
  });

  const [first, ...rest] = meet.title.split(" ");
  const current = screens[active];

  return (
    <section
      className="sc-meet"
      id="product"
      ref={track}
      style={{ "--count": screens.length } as React.CSSProperties}
      data-tone="light"
    >
      <div className="sc-meet-pin">
        <h2 className="sc-display sc-meet-title">
          <span>{first}</span> <span>{rest.join(" ")}</span>
        </h2>

        <div className="sc-meet-phone" style={{ transform: `rotate(${tilts[active % tilts.length]}deg)` }}>
          <Phone>
            {screens.map((s, i) => (
              <Image
                key={s.screen.src}
                src={s.screen.src}
                alt={i === active ? s.screen.alt : ""}
                aria-hidden={i === active ? undefined : true}
                fill
                sizes="300px"
                className="sc-meet-screen"
                data-active={i === active || undefined}
                loading="eager"
              />
            ))}
          </Phone>
        </div>

        <ol className="sc-meet-list" aria-label="Screens">
          {screens.map((s, i) => (
            <li key={s.name} data-active={i === active || undefined}>
              <button
                type="button"
                aria-current={i === active ? "step" : undefined}
                onClick={() => scrollToProgress(track.current, (i + 0.5) / screens.length, lenis)}
              >
                {s.name}
              </button>
              <div className="sc-meet-detail" aria-hidden={i !== active}>
                <p className="sc-meet-kicker">{s.kicker}</p>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <aside className="sc-meet-aside" aria-live="polite">
          <div className="sc-meet-photo">
            {screens.map((s, i) => (
              <Image
                key={s.aside.src}
                src={s.aside.src}
                alt={i === active ? s.aside.alt : ""}
                aria-hidden={i === active ? undefined : true}
                fill
                sizes="240px"
                data-active={i === active || undefined}
                style={{ objectFit: "cover", objectPosition: s.aside.position }}
              />
            ))}
          </div>
          <p key={current.aside.caption} className="sc-meet-caption">
            {current.aside.caption}
          </p>
        </aside>

        <p className="sc-meet-count" aria-hidden="true">
          {String(active + 1).padStart(2, "0")} / {String(screens.length).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}
