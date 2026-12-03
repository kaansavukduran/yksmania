import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { conditioningCases, conditioningTitle } from "../src/learning/conditionedResponse";
import { osymRows } from "../src/learning/osym";

it("keeps the same sound before and after with no food in either comparison", () => {
  expect(conditioningCases.map(({ signal, food, response }) => [signal, food, response])).toEqual([
    [false, true, true],
    [true, false, false],
    [true, true, true],
    [true, false, true],
  ]);
  const original = osymRows.filter(({ y, e, test, q }) => y === 2018 && e === "AYT" && test === "Fen Bilimleri" && q === 34);
  expect(original).toEqual([expect.objectContaining({ a: "D", physicalPage: 46, form: "deney", topic: "detail-289", scopeNote: expect.stringContaining("Tarihsel") })]);
  expect(studyCheatSheet("detail-289")?.examples.some(example => example.stepFigures?.includes(conditioningTitle))).toBe(true);
});
