import { expect, test } from "vitest";
import { tracePorroPair } from "../src/learning/sectionFigures/physicsFiguresPrism";

test("two perpendicular Porro prisms return the ray forward with a shifted transverse position", () => {
  for (const x of [-1.5, -2, -2.5]) {
    for (const y of [-.75, -1.1, -1.45]) {
      const { points, first, second } = tracePorroPair(x, y);
      expect(points).toHaveLength(10);
      expect(points[0]).toEqual([x, y, 0]);
      expect(points[4][0]).toBeCloseTo(-x, 10);
      expect(points[4][1]).toBeCloseTo(y, 10);
      expect(points[4][2]).toBeCloseTo(2, 10);
      expect(points[5][0]).toBeCloseTo(-x, 10);
      expect(points[5][1]).toBeCloseTo(y, 10);
      expect(points[5][2]).toBeCloseTo(0, 10);
      const exit = points.at(-1)!;
      expect(exit[0]).toBeCloseTo(-x, 10);
      expect(exit[1]).toBeCloseTo(-y, 10);
      expect(exit[2]).toBeCloseTo(2.4, 10);
      for (const model of [first, second]) {
        expect(model.events.map(event => event.kind)).toEqual(["giriş", "tam yansıma", "tam yansıma", "çıkış"]);
        expect(model.events[1].angle).toBeCloseTo(45, 10);
        expect(model.events[2].angle).toBeCloseTo(45, 10);
        expect(model.out[0]).toBeCloseTo(0, 10);
        expect(model.out[1]).toBeCloseTo(-1, 10);
      }
    }
  }
});
