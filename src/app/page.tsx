import type { Metadata, Viewport } from "next";
import Image from "next/image";
import "@/components/home/home.css";
import { SmoothScroll } from "@/components/home/SmoothScroll";
import { Rail } from "@/components/home/Rail";
import { Clock } from "@/components/home/Clock";
import { BriefEntry, Entry, SectionHead } from "@/components/home/Entry";
import { Parallax } from "@/components/home/Parallax";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { StickyEntries } from "@/components/home/StickyEntries";
import { Statement } from "@/components/home/Statement";
import { SiteFooter } from "@/components/home/SiteFooter";
import { ReturnPoint } from "@/components/home/ReturnPoint";
import { bodyFont, displayFont } from "@/components/home/fonts";
import { profile } from "@/data/profile";
import { ProjectArt, artBackground } from "@/components/home/ProjectArt";
import { getProject } from "@/data/projects";
import { projectGroups } from "@/data/projectGroups";
import { achievements } from "@/data/achievements";
import { siteConfig } from "@/data/site";
import { displayName, focusAreas } from "@/data/home";

export const metadata: Metadata = {
  title: { absolute: siteConfig.siteName },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "recognition", label: "Recognition" },
  { id: "contact", label: "Contact" },
];

/** "Bandung, Indonesia" → "Bandung". */
const city = (location: string) => location.split(",")[0];

/** Awards and roles, newest first. */
function recognitionRows() {
  return [...achievements]
    .sort((a, b) => b.year - a.year)
    .map((a) => ({
      id: a.id,
      year: a.year,
      title: a.title,
      org: a.organization,
    }));
}

export default function HomePage() {
  const mail = profile.socials.find((s) => s.href.startsWith("mailto:"));
  const web = profile.socials.filter((s) => s.href.startsWith("http"));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: profile.intro,
    url: siteConfig.url,
    email: mail?.href.replace("mailto:", ""),
    sameAs: web.map((s) => s.href),
  };
  const [firstName, lastName] = displayName.split(" ");

  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className={`home ${bodyFont.variable} ${displayFont.variable}`}>
        <Rail items={sections} />
        <Clock
          city={city(profile.location)}
          country="Indonesia"
          timeZone="Asia/Jakarta"
        />

        <main id="main">
          {/* About: the name on the left, portrait and intro on the right */}
          <section className="home-hero" id="about">
            <div className="home-hero-name">
              <h1 className="home-bigname">
                <span>{firstName}</span>
                <span>{lastName}</span>
              </h1>
            </div>
            <div className="home-hero-intro">
              <div className="home-polaroid">
                <figure>
                  <Parallax strength={-36}>
                    <Image
                      src={profile.avatar}
                      alt={profile.avatarAlt}
                      fill
                      priority
                      sizes="280px"
                    />
                  </Parallax>
                </figure>
              </div>
              <p className="home-bio">
                My name is {displayName}. I&apos;m currently building iOS apps
                at Apple Developer Academy @ UC Jakarta.
              </p>
              <ul className="home-chips">
                {focusAreas.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </section>

          <Statement text={profile.tagline} />

          {/* Projects, grouped by where they were made (data/projectGroups.ts) */}
          <section id="projects" className="home-groups">
            {projectGroups.map((group) => (
              <StickyEntries
                key={group.id}
                heading={<SectionHead title={group.organization} subtitle={group.subtitle} />}
                count={group.items.length}
              >
                {group.items.map((item) => {
                  const p = item.slug ? getProject(item.slug) : undefined;
                  if (!p) return <BriefEntry key={item.title} {...item} />;
                  return (
                    <Entry
                      key={p.slug}
                      href={`/projects/${p.slug}`}
                      art={
                        <span style={{ background: artBackground[p.slug] ?? "#f1efec" }}>
                          <ProjectArt slug={p.slug} title={p.title} />
                        </span>
                      }
                      title={p.title}
                      meta={`${p.role} · ${p.duration}`}
                      summary={p.summary}
                      tags={p.technologies}
                      points={p.features.map((f) => ({ title: f.title, text: f.description }))}
                      result={
                        p.outcomeSummary
                          ? { label: "As a result", text: p.outcomeSummary }
                          : undefined
                      }
                    />
                  );
                })}
              </StickyEntries>
            ))}
          </section>

          {/* Recognition */}
          <section id="recognition" className="pt-12">
            <div className="home-col">
              <SectionHead title="Recognition" subtitle="Awards & Roles" />
              <ul className="home-rows">
                {recognitionRows().map((r, n) => (
                  <li
                    key={r.id}
                    data-reveal
                    data-reveal-delay={(0.04 * (n % 3)).toFixed(2)}
                  >
                    <span className="y">{r.year}</span>
                    <span className="t">{r.title}</span>
                    <span className="o">{r.org}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
        <div id="contact" aria-hidden="true" />

        <SiteFooter />
      </div>
      <ScrollReveal />
      <ReturnPoint />
    </SmoothScroll>
  );
}
