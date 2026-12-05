import { expect, test } from "vitest";
import { pascalLoadState } from "../src/learning/mebiPascalBoundary";

test("adds the same piston increment to a wall and a deeper bottom without equalizing totals", () => {
  expect(pascalLoadState(0)).toEqual({
    increment: 0,
    vehicle: [
      { name: "K", depth: 0.4, water: 4, total: 4 },
      { name: "L", depth: 0.6, water: 6, total: 6 },
    ],
  });
  for (const [load, increment] of [[2500, 12.5], [10000, 50], [15000, 75]]) {
    const state = pascalLoadState(load);
    expect(state.increment).toBe(increment);
    expect(state.vehicle.map(({ total }) => total)).toEqual([4 + increment, 6 + increment]);
    expect(state.vehicle[1].total - state.vehicle[0].total).toBe(2);
  }
});
