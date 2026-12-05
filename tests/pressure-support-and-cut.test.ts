import { expect, test } from "vitest";
import { cutPressure, sectionPressure, stackedPressure } from "../src/learning/pressureSupportAndCut";

test("the base sees both brick weights and the same contact area", () => {
  expect(stackedPressure()).toEqual({ lowerWeight: 40, upperLoad: 20, force: 60, area: .02, pressure: 3000 });
  expect(stackedPressure(0).pressure).toBe(2000);
});

test("removing a full-height core changes the force and area by the same fraction", () => {
  const { full, ring, core } = cutPressure(25, .25);
  expect(full.force).toBeCloseTo(240);
  expect(ring.force).toBeCloseTo(180);
  expect(core.force).toBeCloseTo(60);
  expect(full.area).toBeCloseTo(ring.area + core.area);
  expect([full.pressure, ring.pressure, core.pressure]).toEqual([6000, 6000, 6000]);
  expect(sectionPressure(.035, .5).pressure).toBe(12_000);
});
