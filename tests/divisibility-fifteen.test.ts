import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { divisibilityFifteen, divisibilityFifteenExampleTitle, divisibilityFifteenTitle, divisibilityPrefixes } from "../src/learning/divisibilityFifteen";
import { studyGuide } from "../src/learning/guides";

it("requires both factors for every offered last digit", () => {
  for (const prefix of divisibilityPrefixes) {
    for (let digit = 0; digit <= 9; digit++) {
      const result = divisibilityFifteen(prefix, digit);
      expect(result.byFifteen).toBe(result.value % 15 === 0);
      expect(result.byThree).toBe(result.value % 3 === 0);
      expect(result.byFive).toBe(result.value % 5 === 0);
    }
  }
  expect(divisibilityFifteen(24, 3)).toMatchObject({ byThree: true, byFive: false, byFifteen: false });
  expect(divisibilityFifteen(24, 5)).toMatchObject({ byThree: false, byFive: true, byFifteen: false });
  expect(divisibilityFifteen(28, 5)).toMatchObject({ byThree: true, byFive: true, byFifteen: true });
});

it("opens the same visual and example in the lesson and separate sheet", () => {
  expect(studyGuide("bolme-bolunebilme")?.sections.find(({ title }) => title === divisibilityFifteenTitle)?.figureTitle)
    .toBe(divisibilityFifteenTitle);
  const sheet = studyCheatSheet("detail-200");
  expect(sheet?.examples.find(({ title }) => title === divisibilityFifteenExampleTitle)?.stepFigures)
    .toEqual([divisibilityFifteenTitle, undefined, undefined]);
});
