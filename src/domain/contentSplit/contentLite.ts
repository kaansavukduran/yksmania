import index from "virtual:yks-lite-index";
import type { Lesson, Subject } from "../model";
import { liteLessons, upgradeLessons } from "./liteContent";

/*
 * F7b · Uygulama derlemesinde `src/domain/content.ts` yerine geçen hafif modül
 * (vite.config.ts → scripts/vite-content-split.mjs). Dışa aktarımlar ve
 * anlamları content.ts ile aynıdır; ağır alanlar `upgradeContent` ile tam
 * içerikten yerinde doldurulur.
 */

export const subjects: Subject[] = index.subjects;
export const lessons: Lesson[] = liteLessons(index);

// O(1) index over `lessons`; the first lesson with an id wins, exactly like
// `lessons.find`. Rebuilt if the array length ever changes.
let lessonIndex: Map<string, Lesson> | undefined;
let lessonIndexSize = -1;
export const lessonById = (id: string): Lesson | undefined => {
  if (!lessonIndex || lessonIndexSize !== lessons.length) {
    lessonIndex = new Map();
    for (const l of lessons) if (!lessonIndex.has(l.id)) lessonIndex.set(l.id, l);
    lessonIndexSize = lessons.length;
  }
  return lessonIndex.get(id);
};
export const subjectById = (id: string) => subjects.find((s) => s.id === id);

export function upgradeContent(full: { lessons: readonly Lesson[]; subjects: readonly Subject[] }) {
  upgradeLessons(lessons, subjects, full);
}
