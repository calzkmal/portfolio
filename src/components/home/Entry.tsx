/** Centred section title on one line with its subtitle under it; both reveal on scroll. */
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
        {subtitle}
      </p>
    </header>
  );
}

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
