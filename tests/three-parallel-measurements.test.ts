import { expect, it } from "vitest";
import { threeParallelMeasurements } from "../src/learning/threeParallelMeasurements";

it("leaves the two closed parallel branches unchanged when the third branch opens", () => {
  expect(threeParallelMeasurements(4, true)).toEqual({
    resistances: [12, 6, 4], voltages: [12, 12, 12], branchCurrents: [1, 2, 3], sourceCurrent: 6, equivalent: 2,
  });
  for (let r = 4; r <= 12; r++) {
    const closed = threeParallelMeasurements(r, true);
    const open = threeParallelMeasurements(r, false);
    expect(closed.voltages.slice(0, 2)).toEqual(open.voltages.slice(0, 2));
    expect(closed.branchCurrents.slice(0, 2)).toEqual(open.branchCurrents.slice(0, 2));
    expect(open.voltages[2]).toBe(0);
    expect(open.branchCurrents[2]).toBe(0);
    expect(closed.sourceCurrent - open.sourceCurrent).toBeCloseTo(12 / r, 12);
    expect(open.equivalent).toBe(4);
  }
});
