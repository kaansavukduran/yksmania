import { expect, it } from "vitest";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps registered slider values within the native input step grid", () => {
  for (const [lesson, figures] of Object.entries(sectionFigures)) {
    for (const [title, { param }] of Object.entries(figures)) {
      if (!param) continue;
      const { min, max, init, step } = param;
      const label = `${lesson} · ${title}`;
      expect(step, label).toBeGreaterThan(0);
      expect(init, label).toBeGreaterThanOrEqual(min);
      expect(init, label).toBeLessThanOrEqual(max);
      for (const value of [init, max]) {
        const steps = (value - min) / step;
        expect(steps, label).toBeCloseTo(Math.round(steps), 8);
      }
    }
  }
});
