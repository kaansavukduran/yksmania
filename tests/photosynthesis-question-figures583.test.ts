import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { nitrogenQuestionFigures, nitrogenQuestionId, phaseQuestionFigures, phaseQuestionId } from "../src/learning/photosynthesisQuestionFigures";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

it("binds each biology diagram to its given facts, choice order and help revision", () => {
  const lesson = lessonById("ayt-fotosentez-tepkimeler")!;
  for (const [id, expected] of [
    [phaseQuestionId, phaseQuestionFigures],
    [nitrogenQuestionId, nitrogenQuestionFigures],
  ] as const) {
    const q = localizedQuestionView(lesson.questions.find(question => question.id === id)!);
    const question = practiceQuestionView({
      id: q.id, prompt: q.prompt.tr, passage: q.passage?.tr,
      options: q.options.map(({ tr }) => tr), answer: q.answer,
      hint: q.hint.tr, explanation: q.explanation.tr, guidance: q.guidance,
    });
    const bound = { ...question, guidance: resolvedGuidance(question) };
    expect(sourceQuestionPresentation(bound)).toMatchObject({ ...expected, source: { shortLabel: "Özgün öğretim soruları" } });
    expect(sourceQuestionPresentation({ ...bound, prompt: "Farklı bir deney." })).toBeUndefined();
    expect(sourceQuestionPresentation({ ...bound, answer: (bound.answer + 1) % bound.options.length })).toBeUndefined();
    const oldHelp = sourceQuestionPresentation({ ...bound, explanation: "Önceki çözüm sürümü." });
    expect(oldHelp?.figure).toEqual(expected.figure);
    expect(oldHelp?.hintFigure).toBeUndefined();
    expect(oldHelp?.stepFigures).toBeUndefined();
  }
});

it("reserves the ATP/NADPH and usable nitrogen results for the revealed solution", () => {
  expect(JSON.stringify([phaseQuestionFigures.figure, phaseQuestionFigures.hintFigure])).not.toMatch(/ATP|NADPH/u);
  expect(JSON.stringify([nitrogenQuestionFigures.figure, nitrogenQuestionFigures.hintFigure])).not.toMatch(/Kullanılabilir azot|Enzimli dönüşümler/u);
  expect(phaseQuestionFigures.stepFigures.map(({ title }) => title)).toContain("ATP ve NADPH’nin yolu");
  expect(JSON.stringify(nitrogenQuestionFigures.stepFigures.at(-1))).toContain("Kullanılabilir azot");
});
