import { expect, it } from "vitest";
import { parallelCellRuntime } from "../src/learning/parallelCellRuntime";

it("keeps load current constant while the remaining parallel cells share it", () => {
  const cases = [0, 1, 2].map(mode => parallelCellRuntime(mode, 1.5));
  expect(cases.map(c => [c.branches, c.active, c.current, c.perActiveCell, c.hours]))
    .toEqual([[3, 3, 3, 1, 1.5], [4, 4, 3, .75, 2], [4, 3, 3, 1, 1.5]]);
  for (let mode = 0; mode <= 2; mode++) {
    for (const capacity of [1, 1.5, 2, 2.5, 3]) {
      const state = parallelCellRuntime(mode, capacity);
      expect(state.active * state.perActiveCell).toBe(3);
      expect(state.hours * state.perActiveCell).toBeCloseTo(capacity, 12);
    }
  }
});
