import type { LessonGuide } from "../../src/learning/guides/types";

export function sectionFigureReferences(guide: LessonGuide) {
  const titles = new Set<string>();
  for (const section of guide.sections) {
    titles.add(section.figureTitle ?? section.title);
  }
  for (const example of guide.examples) {
    for (const step of example.steps) {
      if (step.figureTitle) titles.add(step.figureTitle);
    }
  }
  return titles;
}
