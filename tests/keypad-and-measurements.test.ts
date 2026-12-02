import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { firstKeypad, keypadExampleTitle, keypadTitle, mapKeypad, scalePairs, scalesExampleTitle, scalesTable, scalesTitle, secondKeypad } from "../src/learning/keypadAndMeasurements";

it("preserves position in both directions before doing any arithmetic", () => {
  const correspondence = [0, 7, 8, 9, 1, 2, 3, 4, 5, 6];
  for (const [digit, converted] of correspondence.entries()) {
    expect(mapKeypad(digit, firstKeypad, secondKeypad)).toBe(converted);
    expect(mapKeypad(converted, secondKeypad, firstKeypad)).toBe(digit);
  }
  expect(mapKeypad(17, firstKeypad, secondKeypad)).toBe(74);
  expect(mapKeypad(125 - 74, secondKeypad, firstKeypad)).toBe(84);
});

it("counts the independent errors by weight and keeps the complete sample space", () => {
  for (const [gap, expected] of [4600, 2400, 300, 0].entries()) {
    const { rows, matchingBasisPoints } = scalePairs(gap);
    expect(rows.flat().reduce((sum, { product }) => sum + product, 0)).toBe(10000);
    expect(matchingBasisPoints).toBe(expected);
    for (const { first, second, equal } of rows.flat()) expect(equal).toBe(62 + first === (62 + gap) + second);
  }
});

it("connects the historical source and the original solved examples", () => {
  const official = osymRows.filter(({ y, e, test, q }) => y === 2018 && e === "TYT" && test === "Temel Matematik" && (q === 23 || q === 29));
  expect(official.map(({ q, physicalPage, a }) => [q, physicalPage, a])).toEqual([[23, 28, "D"], [29, 30, "D"]]);
  expect(studyCheatSheet("detail-199")?.examples.find(({ title }) => title === keypadExampleTitle)?.stepFigures?.[0]).toBe(keypadTitle);
  const sheet = studyCheatSheet("topic-tyt-mat-olasilik-kaynak-036");
  expect(sheet?.sections.find(({ title }) => title === scalesTitle)?.table).toEqual(scalesTable);
  expect(sheet?.examples.find(({ title }) => title === scalesExampleTitle)?.stepFigures?.[0]).toBe(scalesTitle);
});
