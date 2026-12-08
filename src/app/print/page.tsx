import type { Metadata } from "next";
import "@/components/home/home.css";
import "./print.css";
import { bodyFont, displayFont } from "@/components/home/fonts";
import { ProjectArt, artFrameBackground } from "@/components/home/ProjectArt";
import { profile } from "@/data/profile";
import { getProject } from "@/data/projects";
import { storyBeats, storyStats } from "@/data/story";
import { projectGroups } from "@/data/projectGroups";
import { achievements } from "@/data/achievements";
import { displayName, focusAreas } from "@/data/home";

/**
 * The portfolio as an A4-landscape PDF, in the home page's design.
 * Open /print in Chrome and save as PDF (margins: none, background graphics: on), or run
 * Chrome headless: `--headless=new --no-pdf-header-footer --print-to-pdf=out.pdf <url>/print`.
 * Not linked from the site and kept out of search results.
 */

export const metadata: Metadata = {
  title: { absolute: `${displayName} - Portfolio` },
  robots: { index: false, follow: false },
};

/** Public address printed on the pages (PDF readers can't follow relative links). */
const SITE = "https://caindyramdhani.vercel.app";
const host = SITE.replace(/^https?:\/\//, "");

function Sheet({
  section,
  page,
  dark,
  className = "",
  children,
}: {
  section?: string;
  page: number;
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`sheet ${dark ? "sheet-dark" : ""} ${className}`}>
      <header className="sheet-top">
        <span>{section}</span>
        <span>
          {displayName} <i>·</i> {String(page).padStart(2, "0")}
        </span>
      </header>
      {children}
    </section>
  );
}

export default function PrintPage() {
  const [firstName, lastName] = displayName.split(" ");
  const mail = profile.socials.find((s) => s.href.startsWith("mailto:"));
  const web = profile.socials.filter((s) => s.href.startsWith("http"));
  const rows = [...achievements].sort((a, b) => b.year - a.year);

  let page = 0;
  const next = () => ++page;

  return (
    <div className={`home print ${bodyFont.variable} ${displayFont.variable}`}>
      {/* Cover: the About hero */}
      <Sheet page={next()} section="About" className="sheet-hero">
        <div className="home-hero-name">
          <h1 className="home-bigname">
            <span>{firstName}</span>
            <span>{lastName}</span>
          </h1>
        </div>
        <div className="home-hero-intro">
          <div className="home-polaroid">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element -- printed, no optimisation needed */}
              <img src={profile.avatar} alt={profile.avatarAlt} />
            </figure>
          </div>
          <p className="home-bio">
            My name is {displayName}. I&apos;m currently building iOS apps at Apple Developer Academy @ UC
            Jakarta.
          </p>
          <ul className="home-chips">
            {focusAreas.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </Sheet>

      {/* Statement */}
      <Sheet page={next()} section="Approach" className="sheet-statement">
        <p>{profile.tagline}</p>
      </Sheet>

      {/* One opening sheet per organization, then one sheet per project */}
      {projectGroups.map((group) => (
        <div key={group.id} className="contents">
          <Sheet page={next()} section="Projects" className="sheet-group">
            <header className="home-head">
              <h2>{group.organization}</h2>
              <p>+{group.subtitle}</p>
            </header>
            <ol className="group-list">
              {group.items.map((item, n) => {
                const p = item.slug ? getProject(item.slug) : undefined;
                return (
                  <li key={item.title}>
                    <em>#{n + 1}</em>
                    <span className="t">{p?.title ?? item.title}</span>
                    <span className="o">{p ? p.role : "Case study coming soon"}</span>
                  </li>
                );
              })}
            </ol>
          </Sheet>

          {group.items.map((item) => {
            const p = item.slug ? getProject(item.slug) : undefined;
            if (!p) return null;
            const url = `${SITE}/projects/${p.slug}`;
            return (
              <Sheet key={p.slug} page={next()} section={group.organization} className="sheet-project">
                <article className="home-job">
                  <div className="home-job-side">
                    <a className="home-job-art" href={url} style={{ background: artFrameBackground(p) }}>
                      <span>
                        <ProjectArt project={p} />
                      </span>
                    </a>
                    <h3>{p.title}</h3>
                    <p className="home-meta">
                      {p.role} · {p.duration}
                    </p>
                    <p className="home-sum">{p.summary}</p>
                    <ul className="home-stack">
                      {p.technologies.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="print-right">
                    <ol className="home-points">
                      {storyBeats(p).map((beat) => (
                        <li key={beat.key}>
                          <em className="home-point-label">{beat.label}</em> {beat.text}
                        </li>
                      ))}
                      {p.outcomeSummary && (
                        <li className="home-result">
                          As a result: <span>{p.outcomeSummary}</span>
                        </li>
                      )}
                    </ol>
                    {storyStats(p).length > 0 && (
                      <dl className="print-stats">
                        {storyStats(p).slice(0, 3).map((o) => (
                          <div key={o.label}>
                            <dt>{o.value}</dt>
                            <dd>{o.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <a className="home-job-link" href={url}>
                      Read the case study <span aria-hidden="true">↗</span>
                      <small>{url.replace(/^https?:\/\//, "")}</small>
                    </a>
                  </div>
                </article>
              </Sheet>
            );
          })}
        </div>
      ))}

      {/* Recognition */}
      <Sheet page={next()} section="Recognition" className="sheet-recognition">
        <div className="home-col">
          <header className="home-head">
            <h2>Recognition</h2>
          </header>
          <ul className="home-rows">
            {rows.map((r) => (
              <li key={r.id}>
                <span className="y">{r.year}</span>
                <span className="t">{r.title}</span>
                <span className="o">{r.organization}</span>
              </li>
            ))}
          </ul>
        </div>
      </Sheet>

      {/* Contact: the dark footer */}
      <Sheet page={next()} section="Contact" dark className="sheet-footer">
        <div className="home-grid-lines" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="home-foot-body">
          <h2 className="home-bigname home-name">
            <span>{firstName}</span>
            <span>{lastName}</span>
          </h2>
          <div className="home-reach">
            <p className="home-reach-title">Get in touch</p>
            <div className="home-socials">
              {mail && (
                <a href={mail.href}>
                  Email <small>{mail.href.replace("mailto:", "")}</small>
                </a>
              )}
              {web.map((s) => (
                <a key={s.label} href={s.href}>
                  {s.label} <small>{s.href.replace(/^https?:\/\/(www\.)?/, "")}</small>
                </a>
              ))}
              <a href={SITE}>
                Website <small>{host}</small>
              </a>
            </div>
          </div>
        </div>
      </Sheet>
    </div>
  );
}
