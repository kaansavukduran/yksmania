import type { Question } from "../domain/model";
import { forge1113AytMath } from "./forge1113AytMath";
import { forge1113AytGeometry } from "./forge1113AytGeometry";
import { forge1113TurkishParagraph } from "./forge1113TurkishParagraph";

/** Forge 1113 (F5) soruları; mevcut derslerin soru dizisinin sonuna eklenir. */
const parts = [forge1113AytMath, forge1113AytGeometry, forge1113TurkishParagraph];
export const forge1113QuestionsByLesson: Record<string, Question[]> = {};
for (const part of parts)
  for (const [lessonId, questions] of Object.entries(part.byLesson))
    (forge1113QuestionsByLesson[lessonId] ??= []).push(...questions);
export const forge1113FigureCards = parts.flatMap((part) => part.figures);
