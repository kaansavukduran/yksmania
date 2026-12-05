import { expect, test } from "vitest";
import { lessonById } from "../src/domain/content";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { ottomanCampaignQuestionFigures } from "../src/learning/ottomanCampaignQuestionFigures";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { resolvedGuidance } from "../src/learning/questionHelp";

for (const [index, { id, page, figures }] of ottomanCampaignQuestionFigures.entries()) {
  test(`${id} links each role only to its verified question revision`, () => {
    const question = localizedQuestionView(
      lessonById("dunya-gucu-osmanli")!.questions.find((candidate) => candidate.id === id)!,
    );
    const practice = practiceQuestionView({
      id,
      passage: question.passage?.tr,
      prompt: question.prompt.tr,
      options: question.options.map(({ tr }) => tr),
      answer: question.answer,
      hint: question.hint.tr,
      explanation: question.explanation.tr,
      guidance: question.guidance,
    });
    const view = { ...practice, guidance: resolvedGuidance(practice) };
    expect(view.answer).toBe([3, 2][index]);
    const visual = sourceQuestionPresentation(view);
    expect(visual).toMatchObject(figures);
    expect(visual?.source.publicUrl).toBe(`https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=${page}`);
    expect(visual?.source.shortLabel).toBe("Özgün öğretim soruları");
    expect(sourceQuestionPresentation({ ...view, answer: (view.answer + 1) % 5 })).toBeUndefined();
    expect(sourceQuestionPresentation({ ...view, options: [...view.options].reverse() })).toBeUndefined();
    const oldHelp = sourceQuestionPresentation({ ...view, hint: "Yalnız bir sefere bak." });
    expect(oldHelp?.figure).toBe(visual?.figure);
    expect(oldHelp?.hintFigure).toBeUndefined();
    expect(oldHelp?.stepFigures).toBeUndefined();
  });
}
