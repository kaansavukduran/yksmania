import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { polysomeQuestionFigures, polysomeQuestionSnapshot } from "../src/learning/polysomeQuestion";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

it("preserves the old question and attaches figures only to the reviewed help revision", () => {
  const raw = lessonById("ayt-protein-sentezi")!.questions[6];
  const view = practiceQuestionView({ id: raw.id, prompt: raw.prompt.tr, options: raw.options.map(o => o.tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance });
  expect(raw.guidance).toBeUndefined();
  expect(view).toMatchObject(polysomeQuestionSnapshot);
  const guidance = resolvedGuidance(view)!;
  expect(guidance.steps).toHaveLength(3);
  const question = { ...view, guidance };
  const rendered = sourceQuestionPresentation(question)!;
  expect(rendered.figure).toEqual(polysomeQuestionFigures.figure);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(view.id), rendered)).toEqual([]);
  expect(sourceQuestionPresentation({ ...question, answer: 0 })).toBeUndefined();
  const reordered = { ...guidance, steps: [...guidance.steps].reverse() };
  expect(sourceQuestionPresentation({ ...question, guidance: reordered })?.stepFigures).toBeUndefined();
});

it("keeps one shared strand in the given diagram and shows independent chains only in the solution", () => {
  const { figure, hintFigure, stepFigures } = polysomeQuestionFigures;
  expect(figure.segments).toHaveLength(1);
  expect(figure.circles).toHaveLength(3);
  expect(hintFigure.segments).toEqual(figure.segments);
  const chains = stepFigures[1];
  if (chains.kind !== "geometry") throw new Error("Expected a polysome diagram");
  const attachments = chains.segments!.filter(line => line.from[1] === 105);
  expect(attachments.map(line => line.from[0])).toEqual(figure.circles!.map(ribosome => ribosome.center[0]));
  const sheet = studyCheatSheet("detail-332")!;
  expect(sheet.examples.find(example => example.title === "Polizomun üç ayrı ürünü")?.stepFigures?.[1])
    .toBe("Bir mRNA'da birden çok ribozom");
});
