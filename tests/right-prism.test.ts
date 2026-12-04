import { describe, expect, it } from "vitest";
import { traceRightPrism } from "../src/learning/sectionFigures/physicsFiguresPrism";

describe("right isosceles glass prism", () => {
  for (const [index, direction, reflections] of [
    [0, [-1, 0], 1],
    [1, [0, -1], 2],
    [2, [1, 0], 1],
  ] as const) {
    it(`traces both rays through arrangement ${index + 1}`, () => {
      const { rays } = traceRightPrism(index);
      expect(rays).toHaveLength(2);
      const critical = Math.asin(1 / 1.5) * 180 / Math.PI;
      for (const ray of rays) {
        expect(ray.events.map(event => event.kind)).toEqual(["giriş", ...Array(reflections).fill("tam yansıma"), "çıkış"]);
        expect(ray.out[0]).toBeCloseTo(direction[0], 10);
        expect(ray.out[1]).toBeCloseTo(direction[1], 10);
        for (const reflection of ray.events.filter(event => event.kind === "tam yansıma")) {
          expect(reflection.angle).toBeGreaterThan(critical);
          expect(reflection.angle).toBeCloseTo(index === 2 ? 45 + Math.asin(Math.sqrt(2) / 3) * 180 / Math.PI : 45, 10);
        }
      }
      if (index === 2) {
        const [upper, lower] = rays;
        expect(upper.pts[0][1]).toBeGreaterThan(lower.pts[0][1]);
        expect(upper.pts.at(-1)![1]).toBeLessThan(lower.pts.at(-1)![1]);
      }
    });
  }
});
