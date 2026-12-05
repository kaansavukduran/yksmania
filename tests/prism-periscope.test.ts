import { expect, test } from "vitest";
import { tracePrismPeriscope } from "../src/learning/sectionFigures/physicsFiguresPrism";

test("parallel prism faces shift a horizontal ray down by eight units", () => {
  for (let entry = 1; entry <= 3; entry += 0.25) {
    const { points, upper, lower } = tracePrismPeriscope(entry);
    expect(points).toHaveLength(8);
    expect(points[0][1]).toBe(8 + entry);
    expect(points.at(-1)?.[1]).toBeCloseTo(entry, 10);
    const [upperTurn, lowerTurn] = [upper, lower].map(prism => {
      expect(prism.events.map(event => event.kind)).toEqual(["giriş", "tam yansıma", "çıkış"]);
      expect(prism.events[0].angle).toBeCloseTo(0, 10);
      expect(prism.events[1].angle).toBeCloseTo(45, 10);
      expect(prism.events[2].angle).toBeCloseTo(0, 10);
      return prism.events[1].at;
    });
    expect(upperTurn[0]).toBeCloseTo(4 - entry, 10);
    expect(lowerTurn[0]).toBeCloseTo(upperTurn[0], 10);
    expect(upper.out[0]).toBeCloseTo(0, 10);
    expect(upper.out[1]).toBeCloseTo(-1, 10);
    expect(lower.out[0]).toBeCloseTo(1, 10);
    expect(lower.out[1]).toBeCloseTo(0, 10);
  }
});
