import { expect, it } from "vitest";
import { electricalProtectionCases, electricalProtectionExampleTitle, electricalProtectionTitle, heatingRatio } from "../src/learning/electricalProtection";
import { electricalProtectionFigures } from "../src/learning/sectionFigures/electricalProtectionFigures";

it("uses squared current when conductor resistance is unchanged", () => {
  expect([1, 1.5, 2].map(heatingRatio)).toEqual([1, 2.25, 4]);
  const result = electricalProtectionFigures[electricalProtectionExampleTitle];
  expect(result.draw(1.5).readout).toEqual(["1,5 kat akımda ısı gücü 2,25 kat olur."]);
  expect(result.draw(1.5).els).not.toEqual(result.draw(2).els);
});

it("links all four protection situations to distinct diagrams and separate readouts", () => {
  const figure = electricalProtectionFigures[electricalProtectionTitle];
  expect(figure.steps).toHaveLength(4);
  const states = electricalProtectionCases.map((item, index) => {
    const frame = figure.draw(0, index);
    expect(frame.readout).toEqual([item.reading]);
    return JSON.stringify(frame.els);
  });
  expect(new Set(states).size).toBe(4);
});
