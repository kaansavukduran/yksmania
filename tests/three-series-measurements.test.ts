import { expect, it } from "vitest";
import { threeSeriesMeasurements } from "../src/learning/threeSeriesMeasurements";

it("preserves the common current and the source voltage when each third resistance is selected", () => {
  expect(threeSeriesMeasurements(7)).toEqual({
    resistances: [2, 3, 7], current: 2, equivalent: 12, voltages: [4, 6, 14], sourceVoltage: 24,
  });
  for (let resistance = 1; resistance <= 7; resistance++) {
    const state = threeSeriesMeasurements(resistance);
    expect(state.current * state.equivalent).toBeCloseTo(state.sourceVoltage, 12);
    expect(state.voltages.reduce((sum, drop) => sum + drop, 0)).toBeCloseTo(24, 12);
    expect(state.voltages[2] / resistance).toBeCloseTo(state.current, 12);
  }
});
