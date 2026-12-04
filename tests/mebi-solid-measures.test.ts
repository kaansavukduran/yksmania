import { describe, expect, it } from "vitest";
import { solidMeasures } from "../src/learning/mebiSolidMeasures";

const expected = [[4, 8], [6, 24], [4 * Math.PI, 32 * Math.PI / 3], [4 * Math.PI, 16 * Math.PI]];

describe("MEBİ solids volume and cross-sectional area", () => {
  it.each(solidMeasures)("$name keeps the depicted dimensions and the measured ratio consistent", (solid) => {
    const dimensions = solid.dimensions(2);
    const doubled = solid.dimensions(4);
    const [area, volume] = solid.calculate(dimensions);
    const [largeArea, largeVolume] = solid.calculate(doubled);
    const [referenceArea, referenceVolume] = expected[solidMeasures.indexOf(solid)];
    expect(area).toBeCloseTo(referenceArea, 12);
    expect(volume).toBeCloseTo(referenceVolume, 12);
    expect(doubled).toEqual(dimensions.map((value) => 2 * value));
    expect(largeArea).toBeCloseTo(area * 4, 12);
    expect(largeVolume).toBeCloseTo(volume * 8, 12);
    expect(largeArea / largeVolume).toBeCloseTo(area / volume / 2, 12);
  });
});
