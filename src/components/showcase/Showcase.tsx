import "./showcase.css";
import type { ProjectShowcase } from "@/types";
import { ShowcaseHero } from "./ShowcaseHero";
import { Statements } from "./Statements";
import { MeetSection } from "./MeetSection";
import { DemoSection } from "./DemoSection";
import { BuildSection } from "./BuildSection";
import { Closing } from "./Closing";
import { ShowcaseFooter } from "./ShowcaseFooter";

/**
 * A project told as a product launch: hero, statements, "Meet …" with the app screens, a
 * scroll-driven demo, the build, a closing line and its own white footer. The site's rail, clock
 * and dark footer are hidden on this layout (see showcase.css).
 * Inspired by the layout language of Google Cloud x Team USA.
 */
export function Showcase({ showcase }: { showcase: ProjectShowcase }) {
  return (
    <article className="sc">
      <ShowcaseHero hero={showcase.hero} />
      <Statements statements={showcase.statements} />
      <MeetSection meet={showcase.meet} />
      <DemoSection demo={showcase.demo} />
      <BuildSection build={showcase.build} />
      <Closing closing={showcase.closing} />
      <ShowcaseFooter showcase={showcase} />
    </article>
  );
}
