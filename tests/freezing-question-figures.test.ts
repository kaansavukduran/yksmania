import { expect, it } from "vitest";
import { forge016ChemistryLessons } from "../src/learning/forge016Chemistry";
import { freezingQuestionId } from "../src/learning/freezingQuestionFigures";
import { osymRows } from "../src/learning/osym";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

it("matches every 2025 TYT science page and retains the verified keys", () => {
  const rows = osymRows.filter(({ y, e, test }) => y === 2025 && e === "TYT" && test === "Fen Bilimleri");
  expect(rows).toHaveLength(20);
  const key = "BADDAAEBDCCABCECADCE".split("");
  const ends = [3, 6, 9, 12, 16, 20];
  expect(rows.map(({ q, a, physicalPage }) => [q, a, physicalPage])).toEqual(
    key.map((a, i) => [i + 1, a, 36 + ends.findIndex((end) => i + 1 <= end)]),
  );
});

it("opens given values only for the same question and hides stale help visuals", () => {
  const bound = forge016ChemistryLessons.flatMap(({ questions }) => questions).find(({ id }) => id === freezingQuestionId)!;
  const question = {
    id: bound.id,
    prompt: bound.prompt.tr,
    options: bound.options.map(({ tr }) => tr),
    answer: bound.answer,
    hint: bound.hint.tr,
    explanation: bound.explanation.tr,
  };
  const guidance = resolvedGuidance(question);
  const match = sourceQuestionPresentation({ ...question, guidance });
  expect(match?.figure).toMatchObject({
    kind: "table",
    rows: [["Şeker", "0,10", "1", "1"], ["NaCl", "0,10", "2", "1"]],
  });
  expect(match?.hintFigure).toMatchObject({ kind: "table", rows: [["Şeker", "0,10 × 1"], ["NaCl", "0,10 × 2"]] });
  expect(match?.stepFigures).toHaveLength(3);
  expect(sourceQuestionPresentation({ ...question, guidance, answer: 2 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...question, guidance, hint: "Eski ipucu" })).toMatchObject({
    figure: { kind: "table" },
    hintFigure: undefined,
    stepFigures: undefined,
  });
});
