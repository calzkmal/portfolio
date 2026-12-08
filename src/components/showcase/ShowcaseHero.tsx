import Image from "next/image";
import type { ProjectShowcase } from "@/types";
import { FilmButton } from "./FilmButton";
import { JumpLink } from "./JumpLink";

/** "*a phrase*" in the lead is set in ink; the rest stays grey. */
function lead(text: string) {
  return text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith("*") ? <mark key={i}>{part.slice(1, -1)}</mark> : part,
  );
}

/**
 * Opening screen, laid out like the Team USA hero: lead and button top left, the media pinned
 * top right, the big title at the bottom and the app icon in the bottom right corner.
 */
export function ShowcaseHero({ hero }: { hero: ProjectShowcase["hero"] }) {
  const photo = (
    <Image
      src={hero.media.src}
      alt={hero.media.alt}
      fill
      priority
      sizes="(max-width: 900px) 100vw, 670px"
      style={{ objectFit: "cover", objectPosition: hero.media.position }}
    />
  );

  return (
    <section className="sc-hero" id="overview" data-tone="light">
      <div className="sc-hero-inner">
        <p className="sc-hero-text sc-rise">{lead(hero.lead)}</p>
        {hero.film ? (
          <FilmButton film={hero.film} media={photo} />
        ) : (
          <>
            <JumpLink href="#demo" className="sc-pill">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path d="M11.02 7.27 24.73 16l-13.71 8.73z" fill="currentColor" />
              </svg>
              <span>See it work</span>
            </JumpLink>
            <figure className="sc-hero-media">
              <span className="sc-hero-media-frame">{photo}</span>
            </figure>
          </>
        )}
      </div>

      <div className="sc-hero-heading">
        <h1 className="sc-hero-title sc-rise">{hero.headline}</h1>
        {hero.subheadline && (
          <p className="sc-hero-sub sc-rise" style={{ animationDelay: "0.12s" }}>
            {hero.subheadline}
          </p>
        )}
      </div>

      {hero.icon && (
        <div className="sc-hero-logo sc-rise" style={{ animationDelay: "0.3s" }}>
          <Image src={hero.icon.src} alt={hero.icon.alt} width={240} height={240} />
        </div>
      )}
    </section>
  );
}
