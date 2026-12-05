import { expect, it } from "vitest";
import { spherePhotometry } from "../src/learning/mebiSpherePhotometry";

it("keeps a one-square-metre cap while its solid angle and flux shrink", () => {
  for (const [radius, angle, lumens] of [[1, 1, 15], [2, 0.25, 3.75], [3, 1 / 9, 5 / 3]]) {
    const model = spherePhotometry(radius);
    expect(model.solidAngleSr).toBeCloseTo(angle, 10);
    expect(2 * Math.PI * radius ** 2 * (1 - Math.cos(model.halfAngleRad))).toBeCloseTo(1, 10);
    expect(model.patchLumens).toBeCloseTo(lumens, 10);
    expect(model.illuminanceLux).toBeCloseTo(lumens, 10);
    expect(model.totalLumens).toBeCloseTo(60 * Math.PI, 10);
  }
});
