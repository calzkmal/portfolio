import { Plus_Jakarta_Sans } from "next/font/google";

/**
 * The site's one face: Plus Jakarta Sans. Apply both `.variable`s next to the `.home` class;
 * `--home-display` sets all text and `--home-body` the nav and footer links, both the same family.
 */
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--home-display", display: "swap" });
const jakartaBody = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--home-body", display: "swap" });

export const bodyFont = jakartaBody;
export const displayFont = jakarta;
