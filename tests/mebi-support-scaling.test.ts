import { expect, it } from "vitest";
import { similarity026 } from "../src/learning/forge026Physics";

it.each([
  [1, 1, 1, 1],
  [1.5, 2.25, 3.375, 2 / 3],
  [2, 4, 8, .5],
  [3, 9, 27, 1 / 3],
])("keeps the relative supporting section correct for scale %s", (scale, area, volume, support) => {
  const result = similarity026(scale);
  expect(result).toMatchObject({ areaFactor: area, volumeFactor: volume });
  expect(result.relativeSupportFactor).toBeCloseTo(support, 12);
});
