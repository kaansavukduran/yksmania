import { expect, it } from "vitest";
import { additiveColorMix, colorMixChannels, subtractiveColorMix } from "../src/learning/sectionFigures/physicsFiguresColorMix";

it("uses the correct overlap color for each pair and the triple", () => {
  const groups = [[0, 1], [0, 2], [1, 2], [0, 1, 2]];
  const cases = [
    ["lights", additiveColorMix, [[1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]], ["#ffff00", "#ff00ff", "#00ffff", "#ffffff"]],
    ["paints", subtractiveColorMix, [[0, 1, 0], [0, 0, 1], [1, 0, 0], [0, 0, 0]], ["#00ff00", "#0000ff", "#ff0000", "#000000"]],
  ] as const;
  for (const [mix, figure, colors, fills] of cases) {
    groups.forEach((indices, step) => {
      const frame = figure.draw(0, step);
      expect(colorMixChannels(mix, indices)).toEqual(colors[step]);
      const patches = frame.els.filter(element => element.k === "poly");
      expect(patches).toHaveLength(step === 3 ? 7 : 3);
      const intersection = patches.at(-1)!;
      expect(intersection.swatch).toBe(fills[step]);
      expect(intersection.ps.length).toBeGreaterThan(10);
      const x = intersection.ps.reduce((sum, point) => sum + point[0], 0) / intersection.ps.length;
      const y = intersection.ps.reduce((sum, point) => sum + point[1], 0) / intersection.ps.length;
      expect(Math.hypot(x, y)).toBeLessThan(1.5);
    });
  }
});
