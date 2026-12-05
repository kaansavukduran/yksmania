import { expect, it } from "vitest";
import { parallelSourceSharing } from "../src/learning/parallelSourceSharing";

it("holds equal terminal voltage across all source branches and preserves total current", () => {
  expect(parallelSourceSharing(3, 3)).toEqual({ current: 3, branchCurrent: 1, terminalVoltage: 9, equivalentInternal: 1 });
  for (const count of [1, 2, 3]) {
    for (const internal of [1, 2, 3]) {
      const state = parallelSourceSharing(count, internal);
      expect(state.branchCurrent * count).toBeCloseTo(state.current, 12);
      expect(state.terminalVoltage).toBeCloseTo(12 - internal * state.branchCurrent, 12);
      expect(state.terminalVoltage).toBeCloseTo(3 * state.current, 12);
    }
  }
});
