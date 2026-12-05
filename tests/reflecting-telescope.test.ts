import { expect, it } from "vitest";
import { secondaryHalfHeight, telescopePaths, type Point } from "../src/learning/mebiReflectorTelescope";

const subtract = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const length = ([x, y]: Point) => Math.hypot(x, y);
const reflect = ([x, y]: Point, [nx, ny]: Point): Point => {
  const projection = x * nx + y * ny;
  return [x - 2 * projection * nx, y - 2 * projection * ny];
};
const unit = (p: Point): Point => [p[0] / length(p), p[1] / length(p)];

it.each([4, 4.5, 5, 5.5, 6])("follows the reflection law at both mirrors for f=%s", focalLength => {
  const { primaryFocus, sideFocus, rays } = telescopePaths(focalLength);
  expect(primaryFocus).toEqual([-focalLength, 0]);
  expect(sideFocus).toEqual([-3, focalLength - 3]);
  for (const { height, primary, fold } of rays) {
    expect(4 * focalLength * primary[0] + primary[1] ** 2).toBeCloseTo(0, 12);
    expect(Math.abs(height)).toBeGreaterThan(secondaryHalfHeight);
    expect(fold[0] + fold[1]).toBeCloseTo(-3, 12);
    expect(Math.abs(fold[1])).toBeLessThan(secondaryHalfHeight);
    const expectedTowardFold = reflect([1, 0], unit([4 * focalLength, 2 * height]));
    const actualTowardFold = unit(subtract(fold, primary));
    expect(actualTowardFold[0]).toBeCloseTo(expectedTowardFold[0], 12);
    expect(actualTowardFold[1]).toBeCloseTo(expectedTowardFold[1], 12);
    const expectedTowardSide = reflect(actualTowardFold, unit([1, 1]));
    const actualTowardSide = unit(subtract(sideFocus, fold));
    expect(actualTowardSide[0]).toBeCloseTo(expectedTowardSide[0], 12);
    expect(actualTowardSide[1]).toBeCloseTo(expectedTowardSide[1], 12);
    expect(actualTowardSide[1]).toBeGreaterThan(0);
  }
});
