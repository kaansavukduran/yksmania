import { expect, test } from "vitest";
import { vaporHeadspace } from "../src/learning/mebiVaporHeadspace";

test("air adds to the saturation pressure without changing the water contribution", () => {
  expect(vaporHeadspace(25, false).air).toBe(0);
  expect(vaporHeadspace(25, false).total).toBeCloseTo(3.173, 3);
  expect(vaporHeadspace(25, true).total).toBeCloseTo(83.173, 3);
  expect(vaporHeadspace(50, false).total).toBeCloseTo(12.332, 3);
  const mixture = vaporHeadspace(50, true);
  expect(mixture.water).toBe(vaporHeadspace(50, false).water);
  expect(mixture.air).toBeCloseTo(86.708, 3);
  expect(mixture.total).toBeCloseTo(99.040, 3);
});
