import { expect, it } from "vitest";
import {
  seriesCircuitFigure, seriesCircuitReading, seriesCircuitStoryFigure,
} from "../src/learning/sectionFigures/seriesCircuitModel";

it("keeps current shared and the sum of both voltage drops equal to the source", () => {
  for (const supply of [9, 12]) {
    let previous = Infinity;
    for (let second = 2; second <= 8; second++) {
      const result = seriesCircuitReading(supply, second);
      expect(result.resistance).toBe(2 + second);
      expect(result.current).toBeLessThan(previous);
      expect(result.firstDrop / 2).toBeCloseTo(result.current);
      expect(result.secondDrop / second).toBeCloseTo(result.current);
      expect(result.firstDrop + result.secondDrop).toBeCloseTo(supply);
      previous = result.current;
    }
  }
});

it("draws the bottom-leg conventional current to the left and gives the story separate values", () => {
  const teaching = seriesCircuitFigure.draw(4, 0);
  const arrow = teaching.els.find((element) => element.k === "vec");
  expect(arrow?.k === "vec" && arrow.a[0] > arrow.b[0]).toBe(true);
  expect(teaching.readout?.[0]).toContain("akım 2 A");
  expect(seriesCircuitStoryFigure.alt).toContain("9 volt pil");
  expect([2, 3, 4, 5, 6, 7, 8].every((resistance) =>
    !seriesCircuitStoryFigure.draw(resistance, 0).readout?.[0].includes("akım 2 A"))).toBe(true);
});
