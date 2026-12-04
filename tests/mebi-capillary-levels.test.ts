import { expect, it } from "vitest";
import { capillaryLevelsFor } from "../src/learning/mebiCapillaryLevels";

it("makes water rise, the 90-degree state flat, and mercury fall on the same scale", () => {
  const [thinWater, wideWater] = capillaryLevelsFor(0);
  expect(thinWater).toBeCloseTo(28.8, 12);
  expect(wideWater).toBeCloseTo(14.4, 12);
  expect(capillaryLevelsFor(1)).toEqual([0, 0]);
  const [thinMercury, wideMercury] = capillaryLevelsFor(2);
  expect(thinMercury).toBeLessThan(0);
  expect(wideMercury).toBeCloseTo(thinMercury / 2, 12);
});
