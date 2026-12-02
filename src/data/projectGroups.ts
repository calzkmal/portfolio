/**
 * Home page "Projects": every project grouped by where it was made, in the order shown.
 *
 * An item with a `slug` uses that project's full entry in `projects.ts` (with its case study).
 * An item without one shows as a short row: its title, plus `summary` and `meta` when filled in.
 * Only write facts that are true; leave a field out until you have it.
 */

export interface ProjectGroupItem {
  /** Slug of a project in projects.ts. */
  slug?: string;
  title: string;
  meta?: string;
  summary?: string;
}

export interface ProjectGroup {
  id: string;
  organization: string;
  /** Shown under the organization name, after a "+". */
  subtitle: string;
  items: ProjectGroupItem[];
}

export const projectGroups: ProjectGroup[] = [
  {
    id: "apple-developer-academy",
    organization: "Apple Developer Academy",
    subtitle: "iOS Developer Learner · 2026",
    items: [
      { slug: "seagis", title: "Seagis" },
      { slug: "kumpul", title: ".kumpul" },
      { slug: "lilo", title: "LILO" },
      { slug: "catch-the-scott", title: "Catch The Scott" },
      { slug: "stack-house", title: "Stack House" },
    ],
  },
  {
    id: "nasa-space-apps",
    organization: "NASA Space Apps",
    subtitle: "Hackathon · 2026",
    items: [{ slug: "seamon", title: "SEAmon" }],
  },
  {
    id: "senja-solusi",
    organization: "Senja Solusi",
    subtitle: "AI Automation · 2025–2026",
    items: [
      { slug: "ai-automated-articles", title: "AI Automated Articles" },
      { title: "After Effect Automation" },
    ],
  },
  {
    id: "kalbe-nutritionals",
    organization: "Kalbe Nutritionals",
    subtitle: "Business Insight & Data Science Intern · 2025",
    items: [
      { slug: "seki", title: "SEKI" },
      { slug: "sashimi", title: "Sashimi" },
    ],
  },
  {
    id: "upi",
    organization: "UPI",
    subtitle: "Software Engineering · 2021–2025",
    items: [
      { slug: "emodu", title: "Emodu" },
      { slug: "fluxync", title: "Fluxync" },
      { slug: "hiroop", title: "Hiroop" },
    ],
  },
];
