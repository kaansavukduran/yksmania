import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

it.each([
  { index: 1, kind: "geometry", correct: /12 metreküp.*her ay artış olmamıştır/ },
  { index: 2, kind: "table", correct: /A’da katılan kişi sayısı daha yüksek, B’de doluluk oranı daha yüksektir/ },
])("keeps a reading data card answer and rejects stale passage and help snapshots", ({ index, kind, correct }) => {
  const q = lessonById("metin-tablo-gorsel-yorumlama")!.questions[index];
  expect(q.id).toBe(`metin-tablo-gorsel-yorumlama-024-${index + 1}`);
  expect(q.options[q.answer].tr).toMatch(correct);
  const snapshot = {
    id: q.id, passage: q.passage?.tr, prompt: q.prompt.tr, answer: q.answer,
    options: q.options.map(option => option.tr), hint: q.hint?.tr,
    explanation: q.explanation.tr, guidance: q.guidance,
  };
  const visual = sourceQuestionPresentation(snapshot);
  expect(visual?.figure?.kind).toBe(kind);
  expect(visual?.source.itemLabel).toContain("Etkinlik 310");
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(q.id), visual)).toEqual([]);
  expect(sourceQuestionPresentation({ ...snapshot, passage: "Daha eski veri" })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...snapshot, hint: "Eski yardım" })?.stepFigures).toBeUndefined();
});
