import { expect, it } from "vitest";
import { lowerConeHeight, lowerConeRadius, pairedConeVolume, rodVolumes, tipSizes } from "../src/learning/coneVolumeTransfer";

it("keeps the two cone volumes equal at every selectable base height", () => {
  for (let elevation = 8; elevation <= 14; elevation++) {
    const { upperRadius, upperHeight, apexElevation } = pairedConeVolume(elevation);
    expect(upperRadius / lowerConeRadius).toBeCloseTo(elevation / lowerConeHeight);
    expect(upperRadius ** 2 * upperHeight).toBeCloseTo(lowerConeRadius ** 2 * lowerConeHeight);
    expect(apexElevation).toBeCloseTo(elevation + upperHeight);
  }
  expect(pairedConeVolume(8)).toEqual({ upperRadius: 2, upperHeight: 64, apexElevation: 72 });
});

it("measures the second sharpening against the volume of the rod with one tip", () => {
  for (let length = 12; length <= 24; length++) {
    for (const tip of tipSizes) {
      const fractions = rodVolumes(length, tip);
      expect(fractions.initial).toBeCloseTo(length - tip + tip / 3);
      expect(fractions.final).toBeCloseTo(length - 2 * tip + 2 * tip / 3);
      expect(fractions.lossPercentage).toBeCloseTo(100 * (fractions.initial - fractions.final) / fractions.initial);
    }
  }
  expect(rodVolumes(18, 2).lossPercentage).toBeCloseTo(8);
});
