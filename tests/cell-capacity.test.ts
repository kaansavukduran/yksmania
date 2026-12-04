import { expect, it } from "vitest";
import { cellCapacity } from "../src/learning/cellCapacity";

it("preserves the three source rows and charges each hour at the stated constant current", () => {
  expect([0, 1, 2, 3].map(index => cellCapacity(index, 0).totalHours)).toEqual([200, 60, 2, 10]);
  for (let index = 0; index < 4; index++) {
    for (const percent of [0, 25, 50, 75, 100]) {
      const state = cellCapacity(index, percent);
      expect(state.remaining + state.elapsedHours * state.milliamps).toBe(state.capacity);
      expect(state.elapsedHours / state.totalHours).toBe(percent / 100);
    }
    expect(cellCapacity(index, 100).remaining).toBe(0);
  }
});
