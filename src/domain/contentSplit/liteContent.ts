import type { Lesson, Question, Subject } from "../model";
import type { AcademyEpisode } from "../../learning/academyEpisodes";
import type { LiteIndex } from "./liteIndex";
import { contentPlaceholder, liteObject, placeholderOptions, upgradeInPlace } from "./lite";

/*
 * F7b · Hafif dizinden ders, soru ve Akademi nesnelerini kurar ve tam
 * içerikle yerinde yükseltir. Saf işlevler: contentLite.ts ve academyLite.ts
 * bunları gömülü dizinle çağırır, birim testleri gerçek içerikle sınar.
 */

export function liteLessons(index: LiteIndex): Lesson[] {
  return index.lessons.map((row) => {
    const id = String(row.light.id);
    const questions = row.questions.map(([shape, qid, answer, options, skill]) =>
      liteObject<Question>(
        `soru:${qid}`,
        index.shapes[shape],
        { id: qid, answer, options: placeholderOptions(`soru:${qid}`, options), ...(skill === null ? {} : { skill }) },
        contentPlaceholder,
      ),
    );
    return liteObject<Lesson>(`ders:${id}`, index.shapes[row.shape], { ...row.light, questions }, contentPlaceholder);
  });
}

/** Tam içerikle yerinde yükseltir. Ders ve soru nesnelerinin kimliği korunur. */
export function upgradeLessons(
  lessons: readonly Lesson[],
  subjects: readonly Subject[],
  full: { lessons: readonly Lesson[]; subjects: readonly Subject[] },
) {
  if (full.lessons.length !== lessons.length || full.subjects.length !== subjects.length)
    throw Error("LITE_CONTENT_MISMATCH");
  full.lessons.forEach((fullLesson, i) => {
    const lesson = lessons[i];
    if (lesson.id !== fullLesson.id) throw Error("LITE_CONTENT_MISMATCH");
    const liteQuestions = lesson.questions;
    const sameQuestions =
      liteQuestions.length === fullLesson.questions.length &&
      fullLesson.questions.every((q, j) => q.id === liteQuestions[j].id);
    if (sameQuestions) fullLesson.questions.forEach((q, j) => upgradeInPlace(liteQuestions[j], q));
    upgradeInPlace(lesson, fullLesson, sameQuestions ? { questions: liteQuestions } : {});
  });
}

export function liteEpisodes(index: LiteIndex): AcademyEpisode[] {
  return index.episodes.map((row) =>
    liteObject<AcademyEpisode>(`akademi:${String(row.light.id)}`, index.shapes[row.shape], row.light, () => undefined),
  );
}

export function upgradeEpisodes(episodes: readonly AcademyEpisode[], full: readonly AcademyEpisode[]) {
  if (full.length !== episodes.length) throw Error("LITE_ACADEMY_MISMATCH");
  full.forEach((episode, i) => {
    if (episodes[i].id !== episode.id) throw Error("LITE_ACADEMY_MISMATCH");
    upgradeInPlace(episodes[i], episode);
  });
}
