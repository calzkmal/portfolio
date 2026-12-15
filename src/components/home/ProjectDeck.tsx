import Link from "next/link";
import { getProject } from "@/data/projects";
import { projectGroups } from "@/data/projectGroups";
import { DeckScroller } from "./DeckScroller";
import { ProjectArt, artFrameBackground } from "./ProjectArt";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Every project as one card in a single deck, in the order of data/projectGroups.ts
 * (the organization is kept only as a label). Each card: its number, cover art and name,
 * and it opens the case study. The text beside the deck describes the card on top.
 */
export function ProjectDeck() {
  const projects = projectGroups.flatMap((group) =>
    group.items.flatMap((item) => {
      const project = item.slug ? getProject(item.slug) : undefined;
      return project ? [{ project, organization: group.organization }] : [];
    }),
  );
  const total = pad(projects.length);

  return (
    <DeckScroller
      aside={
        <>
          <h2 className="deck-title">
            Them <span>things</span>
          </h2>
          <div className="deck-infos">
            {projects.map(({ project: p, organization }, i) => {
              const [name, subtitle] = p.title.split(" - ");
              return (
                <div key={p.slug} className="deck-info" data-deck-info data-active={i === 0 || undefined}>
                  <p className="deck-info-meta">
                    <span>
                      {pad(i + 1)} / {total}
                    </span>
                    {organization}
                  </p>
                  <h3>{name}</h3>
                  {subtitle && <p className="deck-info-sub">{subtitle}</p>}
                  <p className="deck-info-text">{p.summary}</p>
                  <p className="deck-info-role">
                    {p.role} · {p.duration}
                  </p>
                  <Link className="deck-info-link" href={`/projects/${p.slug}`}>
                    View project <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              );
            })}
          </div>
        </>
      }
    >
      {projects.map(({ project: p }, i) => {
        const [name] = p.title.split(" - ");
        return (
          <li key={p.slug} className="deck-card">
            <Link href={`/projects/${p.slug}`} aria-label={name}>
              <span className="deck-num" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <span className="deck-art" style={{ background: artFrameBackground(p) }} aria-hidden="true">
                <ProjectArt project={p} />
              </span>
              <span className="deck-name">{name}</span>
            </Link>
          </li>
        );
      })}
    </DeckScroller>
  );
}
