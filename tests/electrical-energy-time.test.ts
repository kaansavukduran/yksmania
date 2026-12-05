import { expect, it } from "vitest";
import { electricalEnergyTime } from "../src/learning/electricalEnergyTime";

it("gives the same energy via charge, power and resistive dissipation", () => {
  expect(electricalEnergyTime(6, 4)).toEqual({ current: 2, charge: 8, power: 24, energy: 96 });
  for (const resistance of [3, 6]) {
    for (let seconds = 1; seconds <= 6; seconds++) {
      const state = electricalEnergyTime(resistance, seconds);
      expect(state.energy).toBe(state.charge * 12);
      expect(state.energy).toBe(state.current ** 2 * resistance * seconds);
      expect(state.energy / seconds).toBe(state.power);
    }
  }
});
