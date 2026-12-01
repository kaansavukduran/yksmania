import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { osymRows } from "../src/learning/osym";
import { parallelogramAreaCardId, squareFrameAreas, squareFrameExampleTitle, squareFrameTitle } from "../src/learning/parallelogramAreas";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

const lesson = "tyt-geo-paralelkenar-ozel-dortgenler-032";
const topic = `topic-${lesson}`;

it("relates the official source to the shared geometry skill and keeps original dimensions separate", () => {
  expect(topicPatternSummary(osymRows, topic, "AYT")?.matches).toContainEqual(expect.objectContaining({
    y: 2018, e: "AYT", test: "Matematik", q: 32, physicalPage: 33, a: "B", sharedTytTopics: [topic],
  }));
  expect(squareFrameAreas(0)).toEqual({ separation: 13, original: 169, current: 169, lost: 0 });
  expect(squareFrameAreas(5)).toEqual({ separation: 12, original: 169, current: 156, lost: 13 });
  expect(squareFrameAreas(12)).toEqual({ separation: 5, original: 169, current: 65, lost: 104 });
  expect(studyGuide(lesson)?.examples.find(({ title }) => title === squareFrameExampleTitle)?.answer)
    .toBe("Alan 13 birim² azalır.");
  expect(studyCheatSheet(topic)?.examples.find(({ title }) => title === squareFrameExampleTitle)?.stepFigures)
    .toEqual([squareFrameTitle, undefined, undefined]);
});

it("binds the original parallelogram card and its three solution figures to exact revisions", () => {
  const raw = lessonById(lesson)!.questions.find(({ id }) => id === parallelogramAreaCardId)!;
  const question = {
    id: raw.id, prompt: raw.prompt.tr, options: raw.options.map((option) => option.tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance,
  };
  const view = { ...question, guidance: resolvedGuidance(question) };
  const presentation = sourceQuestionPresentation(view);
  expect(presentation?.figure?.title).toBe("Paralelkenarın tabanı ve dik yüksekliği");
  expect(presentation?.hintFigure?.alt).not.toMatch(/84|42/);
  expect(presentation?.stepFigures?.map(({ title }) => title)).toEqual([
    "Tabanı ve yüksekliği birlikte göster", "Taban ile yüksekliği çarp", "Köşegen alanı ikiye ayırır",
  ]);
  expect(sourceQuestionPresentation({ ...view, prompt: view.prompt.replace("12 birim", "10 birim") })).toBeUndefined();
  const staleHelp = sourceQuestionPresentation({ ...view, hint: "Önceki ipucu." });
  expect(staleHelp?.figure).toEqual(presentation?.figure);
  expect(staleHelp?.hintFigure).toBeUndefined();
  expect(staleHelp?.stepFigures).toBeUndefined();
});
