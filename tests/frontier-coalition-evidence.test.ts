import { expect, test } from "vitest";
import { lessons } from "../src/domain/content";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { frontierEvidenceFigures, frontierEvidenceQuestion, frontierEvidenceSection, frontierEvidenceSource } from "../src/learning/frontierCoalitionEvidence";
import { studyGuide } from "../src/learning/guides";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

test("keeps the three records available in both readers and only shows the matching question roles", () => {
  const lesson = lessons.find(({ id }) => id === "osmanli-kurulus-siyaseti")!;
  const raw = lesson.questions.find(({ id }) => id === frontierEvidenceQuestion.id)!;
  expect(raw.id).toBe(frontierEvidenceQuestion.id);
  const card = practiceQuestionView({
    id: raw.id, prompt: raw.prompt.tr, options: raw.options.map(({ tr }) => tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance,
  });
  expect(card.options[card.answer]).toBe("Beylik, farklı topluluklarla iş birliği kurdu ve yeni insan kaynaklarını bünyesine kattı.");
  const source = sourceQuestionPresentation(card)!;
  const required = requiredSourceVisuals.get(raw.id);
  expect(required).toEqual({ stem: true, hint: true, stepIndexes: [0, 1, 2] });
  expect(source.figure).toEqual(frontierEvidenceFigures.figure);
  expect(source.stepFigures).toEqual(frontierEvidenceFigures.stepFigures);
  expect(source.source.publicUrl).toBe(frontierEvidenceSource);
  expect(missingRequiredSourceVisuals(required, source)).toEqual([]);
  expect(sourceQuestionPresentation({ ...card, answer: 0 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...card, hint: "Başka kayıt" })?.stepFigures).toBeUndefined();
  const table = frontierEvidenceSection.table;
  expect(table?.rowHeaders).toBe(true);
  expect(studyGuide(lesson.id)?.sections.find(({ title }) => title === frontierEvidenceSection.title)?.table).toEqual(table);
  expect(studyCheatSheet("detail-233")?.sections.find(({ title }) => title === frontierEvidenceSection.title)?.table).toEqual(table);
});
