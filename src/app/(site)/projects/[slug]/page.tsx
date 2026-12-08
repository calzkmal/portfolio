import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { Parallax } from "@/components/home/Parallax";
import { ProjectArt, artFrameBackground } from "@/components/home/ProjectArt";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { StoryStatement } from "@/components/home/Statement";
import { isEmptyChapter, storyChapters } from "@/data/story";
import type { StoryChapter } from "@/types";
import { BackLink } from "@/components/page/BackLink";
import { Showcase } from "@/components/showcase/Showcase";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-render every project at build time. */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = `${siteConfig.url}/projects/${project.slug}`;
  return {
    title: project.title,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { type: "article", url, title: project.title },
    twitter: { title: project.title },
  };
}

/**
 * One chapter of the project's story: its label on the left, then a first-person
 * statement that lights word by word, and the evidence under it.
 */
function StoryChapterView({
  label,
  chapter,
  children,
}: {
  label: string;
  chapter: StoryChapter;
  children?: React.ReactNode;
}) {
  const blank = isEmptyChapter(chapter);
  return (
    <section className={blank ? "case-chapter case-story is-empty" : "case-chapter case-story"}>
      <h2 data-reveal>{label}</h2>
      <div className="case-story-main">
        <StoryStatement text={chapter.statement} empty={blank} />
        {!blank && (
          <div className="case-chapter-body" data-reveal data-reveal-delay="0.08">
            {chapter.body?.map((p) => <p key={p}>{p}</p>)}
            {children}
            {chapter.stats && chapter.stats.length > 0 && (
              <dl className="case-outcomes">
                {chapter.stats.map((o) => (
                  <div key={o.label}>
                    <dd>{o.value}</dd>
                    <dt>{o.label}</dt>
                  </div>
                ))}
              </dl>
            )}
            {chapter.quotes?.map((q) => (
              <figure key={q.text} className="case-quote">
                <blockquote>{q.text}</blockquote>
                <figcaption>{q.from}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  if (project.showcase) return <Showcase showcase={project.showcase} />;

  const [name, subtitle] = project.title.split(" - ");
  const facts = [
    { label: "Role", value: project.role },
    { label: "Period", value: project.duration },
    { label: "Year", value: project.year },
    project.team ? { label: "Team", value: project.team } : null,
  ].filter((f) => f !== null);

  return (
    <article className="case">
      <header className="case-hero home-col">
        <BackLink />
        <h1 className="case-title" data-reveal="head">
          {name}
        </h1>
        {subtitle && <p className="case-subtitle">{subtitle}</p>}
        <p className="case-lead">{project.overview}</p>
        {(project.demo || project.github) && (
          <p className="case-links">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer">
                Live demo ↗
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                Code on GitHub ↗
              </a>
            )}
          </p>
        )}
      </header>

      <figure
        className={project.thumbnail ? "case-visual case-visual-photo" : "case-visual"}
        style={{ background: artFrameBackground(project) }}
        data-reveal
      >
        {project.thumbnail ? (
          <ProjectArt project={project} />
        ) : (
          <Parallax strength={-24}>
            <ProjectArt project={project} />
          </Parallax>
        )}
      </figure>

      <div className="home-col">
        <dl className="case-facts" data-reveal>
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="home-chips case-stack" aria-label="Stack" data-reveal>
          {project.technologies.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        {project.gallery.length > 0 && (
          <div className="case-gallery">
            {project.gallery.map((img) => (
              <figure key={img.src} data-reveal>
                <div className="case-gallery-frame">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 820px) 100vw, 780px"
                    style={{ objectFit: img.fit ?? "cover" }}
                  />
                </div>
                {img.caption && <figcaption>{img.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        {storyChapters.map(({ key, label }) => (
          <StoryChapterView key={key} label={label} chapter={project.story[key]}>
            {key === "created" && project.features.length > 0 && (
              <dl className="case-features">
                {project.features.map((f) => (
                  <div key={f.title}>
                    <dt>{f.title}</dt>
                    <dd>{f.description}</dd>
                  </div>
                ))}
              </dl>
            )}
          </StoryChapterView>
        ))}
      </div>

      <ScrollReveal />
    </article>
  );
}
