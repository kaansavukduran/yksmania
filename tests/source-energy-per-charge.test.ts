import { expect, it } from "vitest";
import { sourceEnergyPerCharge } from "../src/learning/sourceEnergyPerCharge";

it("keeps open-circuit voltage while transferred charge and energy are zero", () => {
  for (let charge = 1; charge <= 6; charge++) {
    expect(sourceEnergyPerCharge(charge, false)).toEqual({ volts: 1.5, charge: 0, joules: 0 });
    expect(sourceEnergyPerCharge(charge, true)).toEqual({ volts: 1.5, charge, joules: 3 * charge / 2 });
  }
});
