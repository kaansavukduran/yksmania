import { expect, test } from "vitest";
import { atmosphereBalloonVolume } from "../src/learning/mebiBarometerReadings";

test("keeps the pressure–volume product and derives radius from the same volume", () => {
  expect(atmosphereBalloonVolume(760)).toEqual({ volumeLitres: 3, radiusRatio: 1 });
  const high = atmosphereBalloonVolume(650);
  expect(high.volumeLitres * 650).toBeCloseTo(760 * 3, 10);
  expect(high.volumeLitres).toBeCloseTo(3.50769, 5);
  expect(high.radiusRatio).toBeCloseTo(1.0535, 4);
  expect(high.radiusRatio ** 3).toBeCloseTo(high.volumeLitres / 3, 12);
});
