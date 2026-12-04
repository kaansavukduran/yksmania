import { expect, it } from "vitest";
import { heavyVolume, mixByVolume, mixingDensities } from "../src/learning/mebiDensityMixing";

it.each([
  [10, 32, 30, 32 / 30],
  [20, 40, 40, 1],
  [30, 48, 50, .96],
  [40, 56, 60, 56 / 60],
])("weighs the two liquids by volume at %s cm³", (lightVolume, mass, volume, density) => {
  const mix = mixByVolume(lightVolume);
  expect(mix).toMatchObject({ mass, volume });
  expect(mix.density).toBeCloseTo(density, 12);
  expect(mix.density).toBeGreaterThan(mixingDensities.light);
  expect(mix.density).toBeLessThan(mixingDensities.heavy);
  if (lightVolume === 30) {
    expect(mix.lightMass).toBe(mix.heavyMass);
    expect(lightVolume).toBeGreaterThan(heavyVolume);
  }
});
