import { expect, test } from "vitest";
import { lessons } from "../src/domain/content";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { settlementEvidenceFigures, settlementEvidenceQuestion, settlementPolicySource } from "../src/learning/settlementEvidence";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

test("requires evidence of a household move to establish settlement", () => {
  const course = lessons.find(({ id }) => id === "osmanli-kurulus-siyaseti")!;
  const raw = course.questions.find(({ id }) => id === settlementEvidenceQuestion.id)!;
  const question = practiceQuestionView({
    id: raw.id, prompt: raw.prompt.tr, options: raw.options.map(({ tr }) => tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance,
  });
  const source = sourceQuestionPresentation(question)!;
  expect(question.options[question.answer]).toContain("yerleştirildiğini gösteren liste");
  expect(source.figure).toEqual(settlementEvidenceFigures.figure);
  expect(settlementEvidenceFigures.hintFigure.rows.map(([row]) => row)).toEqual(["Aktör", "Eylem"]);
  expect(settlementEvidenceFigures.stepFigures[1].rows).toEqual([
    ["Gelen haneler ve yerleştirildikleri alan", "Köye iskân uygulandı."],
  ]);
  expect(source.source.publicUrl).toBe(settlementPolicySource);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(raw.id), source)).toEqual([]);
  expect(sourceQuestionPresentation({ ...question, answer: 0 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...question, hint: "Başka ipucu" })?.stepFigures).toBeUndefined();
});
