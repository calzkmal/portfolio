import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import { displayName } from "@/data/home";
import type { ProjectShowcase } from "@/types";

/**
 * White link footer laid out like Team USA's: two columns of links and the app icon on the
 * right, then the name, the small print and a short row of links underneath.
 */
export function ShowcaseFooter({ showcase }: { showcase: ProjectShowcase }) {
  const mail = profile.socials.find((s) => s.href.startsWith("mailto:"));
  const web = profile.socials.filter((s) => s.href.startsWith("http"));

  const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
    {
      title: "Connect",
      links: [
        ...(mail ? [{ label: "Email", href: mail.href }] : []),
        ...web.map((s) => ({ label: s.label, href: s.href, external: true })),
        { label: "Résumé", href: profile.resume, external: true },
      ],
    },
    {
      title: "Portfolio",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/#about" },
        { label: "All projects", href: "/projects" },
        { label: "Recognition", href: "/#recognition" },
      ],
    },
  ];

  return (
    <footer className="sc-footer">
      <div className="sc-footer-primary">
        {columns.map((column) => (
          <div key={column.title} className="sc-footer-column">
            <span className="sc-footer-title">{column.title}</span>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("/") ? (
                    <Link href={link.href}>{link.label}</Link>
                  ) : (
                    <a href={link.href} {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        {showcase.hero.icon && (
          <div className="sc-footer-logos">
            <Image src={showcase.hero.icon.src} alt={showcase.hero.icon.alt} width={108} height={108} />
          </div>
        )}
      </div>

      <div className="sc-footer-secondary">
        <div className="sc-footer-sign">
          <span className="sc-footer-name">{displayName}</span>
          {showcase.footnote && <p>{showcase.footnote}</p>}
        </div>
        <ul>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer">
              Résumé
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
