import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { osymRows } from "../src/learning/osym";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { speedTableFigureData, speedTableQuestion } from "../src/learning/speedTableQuestion";

const question = {
  id: speedTableQuestion.id,
  prompt: speedTableQuestion.prompt.tr,
  options: speedTableQuestion.options.map(({ tr }) => tr),
  answer: speedTableQuestion.answer,
  hint: speedTableQuestion.hint.tr,
  explanation: speedTableQuestion.explanation.tr,
  guidance: speedTableQuestion.guidance,
};

it("matches one candidate speed graph to all four table observations", () => {
  const { times, distances, speeds } = speedTableFigureData;
  const matches = speeds.flatMap(([start, end], index) => {
    const slope = (end - start) / times[times.length - 1];
    return times.every((time, row) => start * time + slope * time ** 2 / 2 === distances[row])
      ? [index]
      : [];
  });
  expect(matches).toEqual([question.answer]);
  expect((speeds[0][0] + speeds[0][1]) * 6 / 2).toBe(24);
  expect(lessonById("dogrusal-hareket")?.questions[1]?.id).toBe(question.id);
  expect(osymRows.find(({ y, e, test, q }) => y === 2018 && e === "TYT" && test === "Fen Bilimleri" && q === 2))
    .toMatchObject({ a: "C", topic: "detail-116", physicalPage: 34 });
});

it("keeps all five graphs with their own options and separates revealed material", () => {
  const view = sourceQuestionPresentation(question);
  expect(view?.figure).toMatchObject({ kind: "table", rows: [["0", "0"], ["2", "8"], ["4", "16"], ["6", "24"]] });
  expect(view?.optionFigures?.map(({ title }) => title)).toEqual(question.options);
  expect(view?.optionFigures?.every(({ alt }) => !/yanıt|doğru|yanlış/i.test(alt))).toBe(true);
  expect(view?.hintFigure?.title).toBe("İlk aralığın iki ucu");
  expect(view?.stepFigures?.map(({ title }) => title)).toEqual(["Her aralıkta alınan ek yol", "Her aralıkta aynı alan"]);
  expect(sourceQuestionPresentation({ ...question, options: [...question.options].reverse() })).toBeUndefined();
  const oldHelp = sourceQuestionPresentation({ ...question, explanation: "Eski çözüm örneği." });
  expect(oldHelp?.optionFigures).toHaveLength(5);
  expect(oldHelp?.hintFigure).toBeUndefined();
  expect(oldHelp?.stepFigures).toBeUndefined();
});
