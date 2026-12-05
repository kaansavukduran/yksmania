import { expect, it } from "vitest";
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
