import { expect, it } from "vitest";
import { supportScale } from "../src/learning/mebiSupportScaling";

it.each([
  [1, 1, 1, 1],
  [1.5, 2.25, 3.375, 2 / 3],
  [2, 4, 8, .5],
  [3, 9, 27, 1 / 3],
])("keeps the relative supporting section correct for scale %s", (scale, area, volume, support) => {
  const result = supportScale(scale);
  expect(result).toMatchObject({ area, volume });
  expect(result.relativeSupport).toBeCloseTo(support, 12);
});
