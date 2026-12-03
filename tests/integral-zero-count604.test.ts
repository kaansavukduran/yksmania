import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { accumulatedSamples, accumulatedValues, integralZeros, integralZeroCountTitle } from "../src/learning/integralZeroCount";

it("counts each endpoint once and finds crossings only on monotone intervals", () => {
  expect(accumulatedValues(-1)).toEqual([-1, 3, 1, 4, -3, 1]);
  const crossings = integralZeros(-1);
  expect(crossings).toHaveLength(3);
  expect(crossings[0]).toBeCloseTo(Math.SQRT1_2);
  expect(crossings[1]).toBeGreaterThan(6);
  expect(crossings[1]).toBeLessThan(8);
  expect(crossings[2]).toBeGreaterThan(8);
  expect(crossings[2]).toBeLessThan(10);
  expect(integralZeros(-4).filter((root) => root === 2)).toEqual([2]);
  expect(integralZeros(-6)).toEqual([]);
  expect(integralZeros(0)).toContain(0);
  expect(accumulatedSamples(-1).filter(([x], index, points) => x % 2 === 0 && points[index-1]?.[0] !== x).map(([,v]) => v)).toEqual(accumulatedValues(-1));
  expect(studyCheatSheet("detail-478")?.examples.some(example => example.stepFigures?.includes(integralZeroCountTitle))).toBe(true);
});
