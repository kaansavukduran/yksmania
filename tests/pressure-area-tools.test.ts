import { expect, test } from "vitest";
import { groundPairs, groundPressure, toolPairs } from "../src/learning/areaPressure";

test("isolates contact area when the normal load stays equal", () => {
  const { snow, vehicle } = groundPairs;
  expect([groundPressure(snow.force, snow.small), groundPressure(snow.force, snow.large)]).toEqual([20_000, 5_000]);
  expect([groundPressure(vehicle.force, vehicle.small), groundPressure(vehicle.force, vehicle.large)]).toEqual([50_000, 20_000]);
  const [nail, blade] = toolPairs;
  expect(groundPressure(nail.force, nail.small * nail.toMetresSquared)).toBe(6_000_000);
  expect(groundPressure(blade.force, blade.large * blade.toMetresSquared)).toBeCloseTo(1_200_000, 4);
});
