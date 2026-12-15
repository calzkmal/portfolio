export type SocialIcon = "github" | "linkedin" | "mail";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export interface Profile {
  name: string;
  initials: string;
  title: string;
  /** One-line value statement shown under the title. */
  tagline: string;
  /** Short introduction shown in the hero. */
  intro: string;
  /** Longer paragraphs used on the home page "About" block. */
  about: string[];
  location: string;
  /** Optional badge above your name on the home page, e.g. "Open to new opportunities". Leave out to hide it. */
  availability?: string;
  /** Path inside /public. Replace with your own photo (e.g. /images/profile.jpg). */
  avatar: string;
  avatarAlt: string;
  /** Path inside /public. Replace with your own CV (keep the filename or update it here). */
  resume: string;
  socials: SocialLink[];
  stats: { value: string; label: string }[];
  skills: { group: string; items: string[] }[];
}

export type ProjectCategory =
  | "Data Engineering"
  | "Machine Learning"
  | "AI Engineering"
  | "iOS App"
  | "Game Development"
  | "Data Analytics"
  | "Automation";

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  /** "contain" shows the whole image (e.g. tall diagrams) instead of cropping it to 16:10. */
  fit?: "cover" | "contain";
}

/**
 * The six chapters every project's story is told in, in this order:
 * created → thinking → impact → voices → together → achievements.
 */
export type StoryChapterKey =
  | "created"
  | "thinking"
  | "impact"
  | "voices"
  | "together"
  | "achievements";

/** Write `EMPTY` as the statement until you have something true to say; it shows as a placeholder. */
export const EMPTY = "[EMPTY]";

export interface StoryChapter {
  /**
   * One first-person line in the voice of the home statement
   * ("I turn complex ideas into practical solutions…"). Shown large, word by word.
   */
  statement: string;
  /** Paragraphs that back the statement up. */
  body?: string[];
  /** Big numbers shown under the body. */
  stats?: { value: string; label: string }[];
  /** For "What others say": what someone said, and who they are. */
  quotes?: { text: string; from: string }[];
  /**
   * Photo behind the chapter's card on the home page; the statement shows over it, blurred, on
   * hover. Falls back to the project's gallery, then its cover.
   */
  image?: ProjectImage;
}

export type ProjectStory = Record<StoryChapterKey, StoryChapter>;

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  /** One or two sentences for cards. */
  summary: string;
  /** Longer overview for the detail page. */
  overview: string;
  /** Card thumbnail (path inside /public). */
  thumbnail?: string;
  /** "cover" fills the frame and crops; "contain" shows the whole image on `thumbnailBg`. Defaults to "cover". */
  thumbnailFit?: "cover" | "contain";
  /** Colour behind a "contain" image, matched to the image's own edges. */
  thumbnailBg?: string;
  thumbnailAlt: string;
  gallery: ProjectImage[];
  technologies: string[];
  featured?: boolean;
  /** Hidden from the whole site (lists, home page, detail page, sitemap) but kept in the data. */
  archived?: boolean;
  role: string;
  duration: string;
  /** Optional; hidden when left out. */
  team?: string;
  /** The case study, told as a story in six chapters. */
  story: ProjectStory;
  /** What was built, piece by piece; shown under "Things I created". */
  features: { title: string; description: string }[];
  /** One line for the home page and the print layout ("As a result: …"). */
  outcomeSummary?: string;
  github?: string;
  demo?: string;
  /**
   * Optional product-launch layout for the case study (hero, product screens, a scroll-driven
   * demo, the build). When set, /projects/<slug> renders the showcase instead of the six chapters.
   */
  showcase?: ProjectShowcase;
}

export interface ShowcaseImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position when the image is cropped. */
  position?: string;
}

/** One app screen in "Meet …": the device frame shows `screen`, the side card shows `aside`. */
export interface ShowcaseScreen {
  name: string;
  text: string;
  screen: ShowcaseImage;
  aside: ShowcaseImage & { caption: string };
}

export interface ShowcaseDemoStep {
  /** Short label for the step chip in the demo frame. */
  chip: string;
  title: string;
  text: string;
}

export type ShowcaseBuildKind = "problem" | "statement" | "work" | "stack";

export interface ShowcaseBuildCard {
  kind: ShowcaseBuildKind;
  title: string;
  text?: string;
  /** For "stack": the tools, shown as chips. */
  items?: string[];
}

export interface ShowcaseFilm {
  /** The YouTube video id, e.g. "Tr0WG2wFm1Y" from https://youtu.be/Tr0WG2wFm1Y. */
  youtubeId: string;
  title: string;
  /** Button label, e.g. "See it work". */
  label: string;
}

export interface ProjectShowcase {
  /**
   * What the product runs on, so its screens get the right frame: "phone" (an iPhone, the default)
   * or "browser" (a desktop browser window, for web apps).
   */
  device?: "phone" | "browser";
  /** Address shown in the browser frame's bar, e.g. "seamon.seagis.app". Only for "browser". */
  url?: string;
  hero: {
    /** The big title, e.g. "Seagis". */
    headline: string;
    /** Smaller line under the headline, e.g. where it was made. Leave out to hide it. */
    subheadline?: string;
    lead: string;
    media: ShowcaseImage;
    icon?: ShowcaseImage;
    badge: string;
    /** Film played by the hero button. Without it, the button scrolls to the demo. */
    film?: ShowcaseFilm;
  };
  /** Large statements lit word by word after the hero. Wrap a word in *stars* to colour it. */
  statements: string[];
  meet: { title: string; screens: ShowcaseScreen[] };
  demo: {
    /** Lines of the big intro title. */
    title: string[];
    intro: string;
    /** Photos that float around the intro title. */
    scatter: ShowcaseImage[];
    /** Which interactive visual renders the demo frame. */
    visual: "seagis-pipeline" | "seamon-trend";
    steps: ShowcaseDemoStep[];
    /** Disclaimer under the frame. */
    note: string;
    /** Screen shown in the frame on the last step. */
    appScreen?: ShowcaseImage;
  };
  build: { title: string; cards: ShowcaseBuildCard[] };
  /** Last dark screen before the footer: one line that sweeps in, and a button under it. */
  closing: {
    statement: string;
    cta: { label: string; href: string };
  };
  /** Small print in the footer's bottom row. */
  footnote?: string;
}

export type AchievementCategory =
  | "Award"
  | "Certification"
  | "Competition"
  | "Organization"
  | "Other";

export interface Achievement {
  id: string;
  category: AchievementCategory;
  title: string;
  organization: string;
  /** Human readable date, e.g. "Mar 2024". */
  date: string;
  /** Used for sorting (newest first). */
  year: number;
  description: string;
  link?: string;
}
