import { expect, test } from "vitest";
import { brakePressureTransfer, syringeDisplacement } from "../src/learning/mebiHydraulicApplications";

test("tracks conservation of liquid volume in the open syringe", () => {
  expect(syringeDisplacement(0)).toEqual({ outgoingMl: 0, remainingMl: 8 });
  expect(syringeDisplacement(1.5)).toEqual({ outgoingMl: 3, remainingMl: 5 });
  expect(syringeDisplacement(3)).toEqual({ outgoingMl: 6, remainingMl: 2 });
});

test("converts the pressure to force on each brake pad", () => {
  expect(brakePressureTransfer(0)).toEqual({ pressureKPa: 0, padForce: 0 });
  expect(brakePressureTransfer(200)).toEqual({ pressureKPa: 500, padForce: 1250 });
  expect(brakePressureTransfer(400)).toEqual({ pressureKPa: 1000, padForce: 2500 });
});
