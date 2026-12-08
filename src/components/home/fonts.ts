import { Mona_Sans, Work_Sans } from "next/font/google";

/**
 * Faces of the site design; apply both `.variable`s next to the `.home` class.
 * Mona Sans (`--home-display`) sets all text; Work Sans (`--home-body`) only the nav and footer links.
 */
export const bodyFont = Work_Sans({ subsets: ["latin"], variable: "--home-body", display: "swap" });
export const displayFont = Mona_Sans({ subsets: ["latin"], variable: "--home-display", display: "swap" });
