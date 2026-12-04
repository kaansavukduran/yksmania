import { expect, it } from "vitest";
import { rheostatPath } from "../src/learning/rheostatPath";

it("reverses the effect of the slider when the other fixed end is connected", () => {
  expect(rheostatPath(4, true)).toEqual({ activeLength: 16, rheostatResistance: 8, totalResistance: 12, current: 1 });
  expect(rheostatPath(16, true)).toEqual({ activeLength: 4, rheostatResistance: 2, totalResistance: 6, current: 2 });
  for (let x = 0; x <= 20; x++) {
    const right = rheostatPath(x, true);
    const left = rheostatPath(x, false);
    expect(right.activeLength + left.activeLength).toBe(20);
    expect(right.current * right.totalResistance).toBeCloseTo(12, 12);
    expect(left.current * left.totalResistance).toBeCloseTo(12, 12);
  }
});
