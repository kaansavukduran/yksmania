import { expect, it } from "vitest";
import { seriesCellPolarity, seriesCellModes } from "../src/learning/seriesCellPolarity";
import { seriesCellPolarityFigures } from "../src/learning/sectionFigures/seriesCellPolarityFigures";
import { seriesCellPolarityTitle } from "../src/learning/seriesCellPolarity";

it("adds same-facing cells and reverses current only above the opposing emf", () => {
  const modes = seriesCellModes.map((_, mode) => seriesCellPolarity(mode, 3));
  expect(modes.map(m => [m.emf, m.current])).toEqual([[1.5, .25], [3, .5], [6, 1], [0, 0], [3, 0]]);
  for (const [volts, expected] of [[2, 1/6], [3, 0], [4, -1/6]] as const) {
    const state = seriesCellPolarity(3, volts);
    expect(state.current).toBeCloseTo(expected, 12);
    const arrows = seriesCellPolarityFigures[seriesCellPolarityTitle].draw(volts, 3).els.filter(e => e.k === "vec");
    expect(arrows.map(e => Math.sign(e.b[0] - e.a[0]))).toEqual(expected === 0 ? [] : Array(3).fill(Math.sign(expected)));
    expect(state.power).toBeCloseTo(6 * expected * expected, 12);
  }
});
