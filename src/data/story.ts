import { EMPTY, type Project, type StoryChapter, type StoryChapterKey } from "@/types";

/** The six chapters of a project story, in the order they are told. */
export const storyChapters: { key: StoryChapterKey; label: string }[] = [
  { key: "created", label: "Things I created" },
  { key: "thinking", label: "How I think" },
  { key: "impact", label: "My impact" },
  { key: "voices", label: "What others say" },
  { key: "together", label: "How I work with others" },
  { key: "achievements", label: "Achievements" },
];

/** True while a chapter still says `[EMPTY]`. */
export const isEmptyChapter = (chapter: StoryChapter) => chapter.statement.trim() === EMPTY;

/** A chapter with nothing written yet. */
export const empty: StoryChapter = { statement: EMPTY };

/** The chapters that have something written, as short beats for the home page and print. */
export function storyBeats(project: Project) {
  return storyChapters
    .filter(({ key }) => !isEmptyChapter(project.story[key]))
    .map(({ key, label }) => ({ key, label, text: project.story[key].statement }));
}

/** Every number the story shows, impact first. */
export function storyStats(project: Project) {
  const order: StoryChapterKey[] = ["impact", "achievements", "created", "thinking", "together", "voices"];
  return order.flatMap((key) => project.story[key].stats ?? []);
}
