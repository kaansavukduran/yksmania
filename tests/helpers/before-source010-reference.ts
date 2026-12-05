import type { PastExamReference } from "../../src/domain/pastExams";
import { beforeScientificQuestions } from "./before-scientific-revision";

const addedIds = new Set(
  Array.from({ length: 10 }, (_, index) => `f036-tyt-mat-dogrusal-denklemler-kaynak-036-${43 + index}`),
);
const newReferenceId = "2024-TYT-MAT-17";
const movedReferenceId = "2024-TYT-MAT-3";
const laterReferences = new Set([
  newReferenceId,
  "2023-TYT-MAT-4",
  "2026-TYT-MAT-2",
  "2026-TYT-MAT-18",
  "2023-TYT-MAT-3",
  "2023-TYT-MAT-26",
  "2026-TYT-MAT-21",
  "2026-TYT-MAT-19",
  "2013-ALES-ILKBAHAR-SAY1-20",
  "2013-ALES-ILKBAHAR-SAY1-18",
  "2011-YGS-MAT-22",
  "2013-YGS-MAT-37",
  "2026-TYT-MAT-22",
  "2026-TYT-MAT-24",
  "2018-TYT-MAT-14",
  "2018-TYT-MAT-11",
  "2018-TYT-MAT-13",
  "2022-AYT-MAT-12",
  "2022-AYT-MAT-13",
  "2022-AYT-MAT-14",
  "2025-TYT-MAT-11",
  "2025-TYT-MAT-29",
  "2025-TYT-MAT-30",
  "2024-TYT-MAT-16",
  "2024-TYT-MAT-31",
  "2024-TYT-MAT-32",
  "2021-TYT-MAT-32",
  "2018-TYT-MAT-28",
  "2020-TYT-FEN-3",
  "2021-TYT-FEN-3",
  "2022-TYT-FEN-3",
  "2026-TYT-FEN-10",
  "2026-AYT-FEN-5",
  "2026-TYT-SOS-3",
  "2023-AYT-TDE-SB1-29",
  "2019-TYT-SOSYAL-3",
  "2024-TYT-MAT-33",
]);

export function beforeCurrentQuestionAdditions<T extends { id: string }>(questions: readonly T[]) {
  return beforeScientificQuestions(questions).filter(({ id }) => !addedIds.has(id));
}

export function beforeSource010References(references: readonly PastExamReference[]) {
  return references.filter(({ id }) => !laterReferences.has(id)).map((reference) => (
    reference.id === movedReferenceId && reference.topicIds.length === 1 && reference.topicIds[0] === "detail-206"
      ? { ...reference, topicIds: ["topic-tyt-mat-dogrusal-denklemler-kaynak-036"] }
      : reference
  ));
}

export function beforeSource010Cases<T>(cases: Record<string, T>) {
  return Object.entries(cases).filter(([id]) => !laterReferences.has(id));
}
