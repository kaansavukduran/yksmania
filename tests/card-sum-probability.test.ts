import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { cardPairs, cardSumQuestion, cardValues } from "../src/learning/cardSumProbability";
import { osymRows } from "../src/learning/osym";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

const row = ({ prompt, options, answer, hint, explanation, guidance, id }: typeof cardSumQuestion) => ({
  id, prompt: prompt.tr, options: options.map(({ tr }) => tr), answer, hint: hint.tr, explanation: explanation.tr, guidance,
});

it("counts six unordered pairs and binds the official records to the right lessons", () => {
  expect(cardValues).toEqual([2, 5, 8, 11]);
  expect(cardPairs).toHaveLength(6);
  expect(cardPairs.map(({ left, right }) => [left, right])).toEqual([[2, 5], [2, 8], [2, 11], [5, 8], [5, 11], [8, 11]]);
  expect(cardPairs.filter(({ sum }) => sum === 13)).toHaveLength(2);
  expect(cardSumQuestion.options[cardSumQuestion.answer].tr).toBe("13");
  expect(lessonById("tyt-mat-olasilik-kaynak-036")?.questions.at(-1)?.id).toBe(cardSumQuestion.id);
  const records = osymRows.filter(({ y, e, test, q }) => y === 2019 && e === "TYT" && test === "Temel Matematik" && [29, 30].includes(q));
  expect(records.map(({ q, a, physicalPage, topic }) => [q, a, physicalPage, topic])).toEqual([
    [29, "D", 31, "topic-tyt-mat-kombinasyon-kaynak-034"],
    [30, "C", 31, "topic-tyt-mat-olasilik-kaynak-036"],
  ]);
});

it("shows only the four given cards before help and rejects mismatched revisions", () => {
  const question = row(cardSumQuestion);
  const view = sourceQuestionPresentation(question);
  expect(view?.figure).toMatchObject({ kind: "geometry", alt: "Soldan sağa üzerinde 2, 5, 8 ve 11 yazan dört kart." });
  expect(view?.source.shortLabel).toBe("Özgün öğretim soruları");
  expect(view?.hintFigure).toMatchObject({ kind: "table", rows: [["2", "5"], ["2", "8"], ["2", "11"]] });
  expect(view?.stepFigures).toHaveLength(2);
  expect(sourceQuestionPresentation({ ...question, options: [...question.options].reverse() })).toBeUndefined();
  const oldHelp = sourceQuestionPresentation({ ...question, explanation: "Önceki çözüm metni." });
  expect(oldHelp?.figure).toBeDefined();
  expect(oldHelp?.hintFigure).toBeUndefined();
  expect(oldHelp?.stepFigures).toBeUndefined();
});
