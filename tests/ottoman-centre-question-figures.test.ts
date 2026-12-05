import { expect, test } from "vitest";
import { lessonById } from "../src/domain/content";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { ottomanCentreQuestionFigures } from "../src/learning/ottomanCentreQuestionFigures";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

for (const { id, publicUrl, figures } of ottomanCentreQuestionFigures) {
  test(`${id} attaches each source role to its current question and help revisions`, () => {
    const original = lessonById("sultan-osmanli-merkez-teskilati")!.questions.find((question) => question.id === id)!;
    const view = localizedQuestionView(original);
    const practice = practiceQuestionView({
      id,
      passage: view.passage?.tr,
      prompt: view.prompt.tr,
      options: view.options.map(({ tr }) => tr),
      answer: view.answer,
      hint: view.hint.tr,
      explanation: view.explanation.tr,
      guidance: view.guidance,
    });
    const question = { ...practice, guidance: resolvedGuidance(practice) };
    const visual = sourceQuestionPresentation(question);
    expect(visual).toMatchObject(figures);
    expect(visual?.source.publicUrl).toBe(publicUrl);
    expect(visual?.source.shortLabel).toBe("Özgün öğretim soruları");

    expect(sourceQuestionPresentation({ ...question, answer: (question.answer + 1) % question.options.length })).toBeUndefined();
    expect(sourceQuestionPresentation({ ...question, options: [...question.options].reverse() })).toBeUndefined();
    const oldHelp = sourceQuestionPresentation({ ...question, hint: "İlk cümleyi tekrar oku." });
    expect(oldHelp?.figure).toBe(figures.figure);
    expect(oldHelp?.hintFigure).toBeUndefined();
    expect(oldHelp?.stepFigures).toBeUndefined();
  });
}
