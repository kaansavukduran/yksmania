import { expect, it } from "vitest";
import { comparisonMassGrams, densityMaterials, densityMeasurements } from "../src/learning/mebiDensityGraphs";

it("gives different volumes at equal masses", () => {
  expect(comparisonMassGrams / densityMaterials[0].density).toBeCloseTo(10, 10);
  expect(comparisonMassGrams / densityMaterials[1].density).toBeCloseTo(112, 10);
});

it.each([1, 2, 2.5, 3])("sets the mass-volume slope and constant density levels to %s", (density) => {
  const [small, medium, large] = densityMeasurements(density);
  expect(large.mass - small.mass).toBeCloseTo((large.volume - small.volume) * density, 12);
  expect(large.volume).toBe(30);
  expect([small.density, medium.density, large.density]).toEqual([density, density, density]);
  expect([small.mass, medium.mass, large.mass]).toEqual([10 * density, 20 * density, 30 * density]);
});
