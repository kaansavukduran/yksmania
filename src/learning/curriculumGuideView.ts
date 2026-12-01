import { curriculumGuideEdits } from "./curriculumGuideEdits";
import type { GuideSection, LessonGuide, WorkedExample } from "./guides/types";

interface ContentEdits<T> {
  updates?: Readonly<Record<string, Partial<T> | undefined>>;
  additions?: readonly { index: number; item: T }[];
}

export interface CurriculumGuideEdit {
  objectives?: string[];
  sections?: ContentEdits<GuideSection>;
  examples?: ContentEdits<WorkedExample>;
}

function applyEdits<T extends { title: string }>(items: T[], edits: ContentEdits<T> | undefined): T[] {
  if (!edits) return items;
  const ready = items.map((item) => {
    const update = edits.updates?.[item.title];
    return update ? { ...item, ...update } : item;
  });
  for (const { index, item } of edits.additions ?? []) ready.splice(index, 0, item);
  return ready;
}

export function curriculumGuideView(guide: LessonGuide | undefined): LessonGuide | undefined {
  const edits = guide && curriculumGuideEdits[guide.id];
  if (!guide || !edits) return guide;
  return {
    ...guide,
    objectives: edits.objectives ?? guide.objectives,
    sections: applyEdits(guide.sections, edits.sections),
    examples: applyEdits(guide.examples, edits.examples),
  };
}
