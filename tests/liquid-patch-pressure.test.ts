import { expect, test } from "vitest";
import { liquidPatchDepths, liquidPatchState } from "../src/learning/liquidPatchPressure";

test("derives the local pressure and force on the same small area from depth", () => {
  expect(liquidPatchDepths.map(point => liquidPatchState(point.depth))).toEqual([
    { pressureKPa: 2, force: 20 },
    { pressureKPa: 5, force: 50 },
    { pressureKPa: 8, force: 80 },
  ]);
  expect(liquidPatchState(.5, 1200)).toEqual({ pressureKPa: 6, force: 60 });
  expect(liquidPatchState(0, 1000)).toEqual({ pressureKPa: 0, force: 0 });
});
