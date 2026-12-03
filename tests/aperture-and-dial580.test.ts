import { expect, it } from "vitest";
import { apertures, dialSize, dialTickChoices, dialWidth, totalWatchLength } from "../src/learning/apertureAndDial";

it("compares the ball with the inscribed diameters at and around contact", () => {
  expect(apertures.map(({ limit }) => limit > 4.5)).toEqual([true, true, false]);
  expect(apertures[0].limit).toBe(5);
  expect(apertures[1].limit).toBeCloseTo(8 / Math.sqrt(3));
  expect(apertures[2].limit).toBeCloseTo(6 * Math.sin(Math.PI / 6));
});

it("uses the same chord offset and total watch length at every interval", () => {
  for (const count of dialTickChoices) {
    const { angle, radius, diameter, strap } = dialSize(count);
    expect(angle).toBe(30 * count);
    expect(radius * Math.cos(angle * Math.PI / 360)).toBeCloseTo(dialWidth / 2);
    expect(diameter + 2 * strap).toBeCloseTo(totalWatchLength);
  }
  expect(dialSize(4).diameter).toBeCloseTo(6);
  expect(dialSize(4).strap).toBeCloseTo(12);
});
