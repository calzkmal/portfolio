import Link from "next/link";
import type { ReactNode } from "react";

/** Centred section title with its "+subtitle" line; both reveal on scroll. */
export function SectionHead({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <header className="home-head">
      <h2 data-reveal="head">{title}</h2>
      <p data-reveal data-reveal-delay="0.1">
        +{subtitle}
      </p>
    </header>
  );
}

const delay = (n: number) => (0.08 * n).toFixed(2);

/** A project without a case study yet: its title, plus a line or two when known. */
export function BriefEntry({
  title,
  meta,
  summary,
}: {
  title: string;
  meta?: string;
  summary?: string;
}) {
  return (
    <article className="home-job home-job-brief" data-reveal>
      <h3>{title}</h3>
      {meta && <p className="home-meta">{meta}</p>}
      {summary && <p className="home-sum">{summary}</p>}
    </article>
  );
}

/**
 * One project on the home page: cover art, title and details on the left,
 * numbered points and a closing result line on the right.
 */
export function Entry({
  art,
  href,
  title,
  meta,
  summary,
  tags,
  points,
  result,
}: {
  art?: ReactNode;
  href: string;
  title: string;
  meta: string;
  summary: string;
  tags?: string[];
  points: { title?: string; text: string }[];
  result?: { label: string; text: string };
}) {
  return (
    <article className="home-job">
      <div className="home-job-side" data-reveal>
        {art && (
          <Link className="home-job-art" href={href} tabIndex={-1} aria-hidden="true">
            {art}
          </Link>
        )}
        <h3>
          <Link href={href}>{title}</Link>
        </h3>
        <p className="home-meta">{meta}</p>
        <p className="home-sum">{summary}</p>
        {tags && tags.length > 0 && (
          <ul className="home-stack">
            {tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>
      <ol className="home-points">
        {points.map((p, n) => (
          <li key={n} data-reveal data-reveal-delay={delay(n + 1)}>
            <em>#{n + 1}</em> {p.title && <b>{p.title}</b>} {p.text}
          </li>
        ))}
        {result && (
          <li
            className="home-result"
            data-reveal
            data-reveal-delay={delay(points.length + 1)}
          >
            {result.label}: <span>{result.text}</span>
          </li>
        )}
        <li data-reveal data-reveal-delay={delay(points.length + 2)}>
          <Link className="home-job-link" href={href}>
            Read the case study <span aria-hidden="true">↗</span>
          </Link>
        </li>
      </ol>
    </article>
  );
}
