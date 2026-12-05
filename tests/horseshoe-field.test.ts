import { expect, it } from "vitest";
import { localMagneticDirection, modelGapField } from "../src/learning/horseshoeMagnet";

it("reverses the field at the same point without changing its relative magnitude", () => {
  const distances = [0, .5, 1, 1.5, 2];
  const magnitudes = distances.map(d => Math.abs(modelGapField(d, true)));
  for (const distance of distances) {
    expect(modelGapField(distance, true)).toBeLessThan(0);
    expect(modelGapField(distance, false)).toBeCloseTo(-modelGapField(distance, true));
  }
  expect(magnitudes).toEqual([...magnitudes].sort((a, b) => b - a));
  expect(new Set(magnitudes).size).toBe(distances.length);
});

it("keeps the compass N unit vector clockwise from north for east declination", () => {
  expect(localMagneticDirection(0)).toEqual([0, 1]);
  const [x, y] = localMagneticDirection(30);
  expect(x).toBeCloseTo(.5);
  expect(y).toBeCloseTo(Math.sqrt(3) / 2);
  expect(localMagneticDirection(-30)).toEqual([-x, y]);
  expect(Math.hypot(x, y)).toBeCloseTo(1);
});
