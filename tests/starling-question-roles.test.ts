import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import {
  clarifiedQuestionView,
  localizedQuestionView,
  questionPresentationRevisions,
} from "../src/domain/questionPresentation";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { helpPanels, resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { starlingQuestionBindings } from "../src/learning/starlingQuestionFigures";

it.each(starlingQuestionBindings)(
  "keeps each role tied to the revision of $id",
  ({ id, figures }) => {
    const original = lessonById("dolasim-damarlar-starling")!.questions.find(
      (question) => question.id === id,
    )!;
    const q = localizedQuestionView(original);
    const question = practiceQuestionView({
      id: q.id,
      prompt: q.prompt.tr,
      passage: q.passage?.tr,
      options: q.options.map(({ tr }) => tr),
      answer: q.answer,
      hint: q.hint.tr,
      explanation: q.explanation.tr,
      guidance: q.guidance,
    });
    const bound = { ...question, guidance: resolvedGuidance(question) };
    const answer = q.answer === 3 ? "+15 mmHg" : "−10 mmHg";

    expect(bound.guidance?.steps).toHaveLength(figures.stepFigures.length);
    expect(figures.figure.alt).not.toContain(answer);
    expect(figures.hintFigure.alt).not.toContain(answer);
    expect(figures.stepFigures.at(-1)?.alt).toContain(answer);
    expect(sourceQuestionPresentation(bound)).toMatchObject({ ...figures });
    expect(sourceQuestionPresentation({ ...bound, answer: 0 })).toBeUndefined();
    expect(
      sourceQuestionPresentation({
        ...bound,
        prompt: "Başka bir kılcal basınç sorusu.",
      }),
    ).toBeUndefined();
    const oldHelp = sourceQuestionPresentation({
      ...bound,
      hint: "Önceki ipucu.",
    });
    expect(oldHelp?.figure).toEqual(figures.figure);
    expect(oldHelp?.hintFigure).toBeUndefined();
    expect(oldHelp?.stepFigures).toBeUndefined();
  },
);

it("upgrades the exact negative-pressure hint while keeping historical personal hints", () => {
  const revision = questionPresentationRevisions.at(-1)!;
  expect(revision.id).toBe(starlingQuestionBindings[1].id);
  const panels = helpPanels(revision.before);
  expect(panels[0].paragraphs).toContain(revision.hint);
  expect(
    panels
      .slice(0, 2)
      .flatMap(({ paragraphs }) => paragraphs)
      .join(" "),
  ).not.toMatch(
    /Negatif farkın yön anlamını kullan|−10 mmHg|sonucun negatif çıkması/,
  );
  expect(
    clarifiedQuestionView({ ...revision.before, hint: "Kendi notum" }).hint,
  ).toBe("Kendi notum");
});
