import { expect, test } from "vitest";
import { spoonObservationAt, spoonRealCm } from "../src/learning/mebiSpoonRefraction";

test("the water interface preserves the true spoon position and moves the apparent tip upward", () => {
  expect(spoonObservationAt(0)).toEqual({ interfaceCm: 0, apparentCm: 6, outgoingAngle: 0 });
  let previous = 6;
  for (const angle of [1, 8, 16, 20, 26, 31]) {
    const { apparentCm, interfaceCm, outgoingAngle } = spoonObservationAt(angle);
    const radians = (degrees: number) => degrees * Math.PI / 180;
    expect(interfaceCm).toBeCloseTo(spoonRealCm * Math.tan(radians(angle)), 10);
    expect(Math.sin(radians(outgoingAngle))).toBeCloseTo(4 / 3 * Math.sin(radians(angle)), 10);
    expect(apparentCm).toBeCloseTo(interfaceCm / Math.tan(radians(outgoingAngle)), 10);
    expect(apparentCm).toBeLessThan(previous);
    expect(outgoingAngle).toBeGreaterThan(angle);
    previous = apparentCm;
  }
});
