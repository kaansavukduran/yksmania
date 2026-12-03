import { expect, it } from "vitest";
import { officialBooklets, pastExamReferencesForTopic } from "../src/domain/pastExams";
import { chemicalSpeciesLesson } from "../src/learning/chemicalSpecies";
import { lewis2026Reference, lewisChoiceQuestion, lewisChoiceRows, lewisOptions } from "../src/learning/chemicalLewisChoices";
import { examTeachingCases } from "../src/learning/pastExamCases";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { savedSourceVisuals, sourceVisualRevisions } from "../src/learning/sourceVisualRevisions";

it("uses the correct valence budget, selectable figures and exact option order", () => {
  expect(lewisChoiceRows.map(({ valence, charge }) => valence - charge)).toEqual([1, 0, 8, 3, 8]);
  expect(lewisOptions.map((figure) => figure.kind === "geometry" ? figure.points?.length : 0)).toEqual([2, 2, 8, 8, 7]);
  expect(chemicalSpeciesLesson.questions.map(({ id }) => id)).toEqual([
    ...Array.from({ length: 10 }, (_, index) => `chemical-species-${index + 1}`), lewisChoiceQuestion.id,
  ]);
  const { id, prompt, options, answer, hint, explanation, guidance } = lewisChoiceQuestion;
  const view = practiceQuestionView({ id, prompt: prompt.tr, options: options.map(({ tr }) => tr), answer, hint: hint.tr, explanation: explanation.tr, guidance });
  const presentation = sourceQuestionPresentation(view);
  expect(presentation?.optionFigures).toEqual(lewisOptions);
  expect(presentation?.optionFigureRevision).toBeTruthy();
  expect(savedSourceVisuals(view, presentation, sourceVisualRevisions(view, presentation)).options).toHaveLength(5);
  expect(sourceQuestionPresentation({ ...view, options: [...view.options].reverse() })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...view, hint: "Önceki açıklama" })?.hintFigure).toBeUndefined();
});

it("links the verified Fen 10 page to the separate official key and teaching example", () => {
  expect(pastExamReferencesForTopic("detail-152")).toContain(lewis2026Reference);
  expect(lewis2026Reference).toMatchObject({ bookletId: "2026-tyt", page: 40, answerPage: 45, answer: "C" });
  expect(officialBooklets.find(({ id }) => id === "2026-tyt")?.sha256).toBe("5216b6fa034f6a50258670527f78f636b1d783b0b8530aee23bf7f7384594347");
  expect(examTeachingCases[lewis2026Reference.id].illustrations?.figures).toHaveLength(5);
});
