"use client";

import Image from "next/image";
import { useState } from "react";
import { useLenis } from "lenis/react";
import type { ProjectShowcase } from "@/types";
import { Browser } from "./Browser";
import { Phone } from "./Phone";
import { scrollToProgress, useStickyProgress } from "./useProgress";

/**
 * "Meet …": the big title pinned at the top, the device standing over it, the list of screens on
 * the left and a field photo with its caption on the right. Scrolling dissolves the screen into the
 * next screen, which holds up however fast the page is scrolled.
 */
export function MeetSection({
  meet,
  device = "phone",
  url,
}: {
  meet: ProjectShowcase["meet"];
  device?: ProjectShowcase["device"];
  url?: string;
}) {
  const lenis = useLenis();
  const { screens } = meet;
  const [active, setActive] = useState(0);

  const track = useStickyProgress<HTMLElement>((progress) => {
    setActive(Math.min(screens.length - 1, Math.floor(progress * screens.length)));
  });

  const [first, ...rest] = meet.title.split(" ");
  const current = screens[active];

  const screensIn = (sizes: string) =>
    screens.map((s, i) => (
      <Image
        key={s.screen.src}
        src={s.screen.src}
        alt={i === active ? s.screen.alt : ""}
        aria-hidden={i === active ? undefined : true}
        fill
        sizes={sizes}
        className="sc-meet-screen"
        data-active={i === active || undefined}
        loading="eager"
      />
    ));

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

        <div className="sc-meet-device" data-device={device}>
          {device === "browser" ? <Browser url={url}>{screensIn("1200px")}</Browser> : <Phone>{screensIn("300px")}</Phone>}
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
