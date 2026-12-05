import { expect, it } from "vitest";
import { coneScreenAt, obstacleRadius } from "../src/learning/mebiShadowObservers";
import { tangentHalfDistanceM, verticalSourceShadow } from "../src/learning/mebiVerticalSourceShadow";

it("affinely projects two equal opaque-disc shadows with opposed center shifts", () => {
  const overlap = verticalSourceShadow(0.3);
  expect(overlap.radiusM).toBeCloseTo(1.6, 10);
  expect(overlap.centerDistanceM).toBeCloseTo(1, 10);
  expect(overlap.intersectionHeightM).toBeCloseTo(2.2, 10);
  expect(tangentHalfDistanceM * 2).toBeCloseTo(1.92, 10);
  expect(verticalSourceShadow(tangentHalfDistanceM)).toMatchObject({ tangent: true, intersectionHeightM: 0 });
  expect(verticalSourceShadow(1.2)).toMatchObject({ tangent: false, intersectionHeightM: 0 });
});

it("keeps the umbra radius fixed only for equal coaxial luminous and opaque discs", () => {
  expect(coneScreenAt(4, obstacleRadius)).toMatchObject({ inner: 2, outer: 4, atTip: false });
  expect(coneScreenAt(10, obstacleRadius)).toMatchObject({ inner: 2, outer: 7, atTip: false });
  expect(coneScreenAt(4).inner).toBeCloseTo(0.5, 10);
  expect(coneScreenAt(9).inner).toBe(0);
});
