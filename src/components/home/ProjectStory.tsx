import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";
import { storyChapters, isEmptyChapter } from "@/data/story";
import { ProjectArt, artBackground, artFrameBackground } from "./ProjectArt";
import { StoryScroller } from "./StoryScroller";

/**
 * One project on the home page, told as a story: the title on top, then a row of cards
 * that slides past as you scroll. The cover opens it, one card per written chapter
 * follows (a photo that blurs on hover to show its first-person statement and headline number),
 * and the case study closes it.
 * Chapters still marked [EMPTY] are left out here.
 */
export function ProjectStory({ project: p }: { project: Project }) {
  const href = `/projects/${p.slug}`;
  const [name, subtitle] = p.title.split(" - ");
  const tint = artBackground[p.slug] ?? "#f1eee9";
  const chapters = storyChapters
    .map((c) => ({ ...c, chapter: p.story[c.key] }))
    .filter((c) => !isEmptyChapter(c.chapter));

  return (
    <StoryScroller
      head={
        <div className="story-title">
          <p className="story-meta">
            {p.role} · {p.duration}
          </p>
          <h3>
            <Link href={href}>{name}</Link>
          </h3>
          {subtitle && <p className="story-sub">{subtitle}</p>}
        </div>
      }
    >
      <li className="story-card story-card-cover">
        <Link
          className="story-panel"
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          style={{ background: artFrameBackground(p) }}
        >
          <span>
            <ProjectArt project={p} />
          </span>
        </Link>
        <p className="story-caption">
          <b>The project</b>
          {p.summary}
        </p>
      </li>

      {chapters.map(({ key, label, chapter }, i) => {
        const stat = chapter.stats?.[0];
        const photo = chapter.image ?? p.gallery[i] ?? (p.thumbnail ? { src: p.thumbnail, alt: p.thumbnailAlt } : undefined);
        return (
          <li key={key} className="story-card">
            <div className="story-panel story-panel-text" data-photo={photo ? "" : undefined} style={{ background: tint }}>
              {photo && (
                <Image className="story-photo" src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 80vw, 40vw" />
              )}
              <p className="story-line">{chapter.statement}</p>
              {stat && (
                <p className="story-stat">
                  <b>{stat.value}</b>
                  {stat.label}
                </p>
              )}
            </div>
            <p className="story-caption">
              <b>{label}</b>
            </p>
          </li>
        );
      })}

      <li className="story-card story-card-end">
        <Link className="story-panel story-panel-text story-panel-link" href={href}>
          <span className="story-line">
            Read the full story <span aria-hidden="true">↗</span>
          </span>
          {p.outcomeSummary && <span className="story-outcome">{p.outcomeSummary}</span>}
        </Link>
        <ul className="story-caption story-tags" aria-label="Stack">
          {p.technologies.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </li>
    </StoryScroller>
  );
}
