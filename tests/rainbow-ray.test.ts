import { expect, test } from "vitest";
import { rainbowIndices, rainbowPeak, rainbowRayAt } from "../src/learning/mebiRainbowRay";

for (const { index, color } of rainbowIndices) {
  test(`${color}: traces one internal reflection independently of the angular formula`, () => {
    for (const height of [.65, .75, .85, .9, .94]) {
      const ray = rainbowRayAt(height, index);
      const expectedRadius = (4 * Math.asin(height / index) - 2 * Math.asin(height)) * 180 / Math.PI;
      for (const point of [ray.entry, ray.reflectedAt, ray.exit, ray.emergent]) {
        expect(Math.hypot(point.x, point.y)).toBeCloseTo(1, 10);
      }
      expect(ray.angularRadius).toBeCloseTo(expectedRadius, 10);
      expect(ray.emergent.x).toBeLessThan(0);
    }
    const peak = rainbowPeak(index);
    expect(peak.angularRadius).toBeGreaterThan(rainbowRayAt(peak.height - .005, index).angularRadius);
    expect(peak.angularRadius).toBeGreaterThan(rainbowRayAt(peak.height + .005, index).angularRadius);
  });
}

test("the brighter primary arc has the red edge farther from the antisolar direction", () => {
  expect(rainbowPeak(rainbowIndices[0].index).angularRadius).toBeCloseTo(42.37, 2);
  expect(rainbowPeak(rainbowIndices[1].index).angularRadius).toBeCloseTo(40.65, 2);
});
