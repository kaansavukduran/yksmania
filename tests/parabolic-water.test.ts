import { expect, it } from "vitest";
import { parabolicReflectionAt, parabolaVertexCm } from "../src/learning/parabolicWater";

it("reflects in the local normal and gives each path the same total length", () => {
  for (const distance of [1.5, 2, 2.5, 3]) {
    for (const y of [-2, -1, 0, 1, 2]) {
      const { hitX, focusX, reflected, reflectedLength, pathLength } = parabolicReflectionAt(distance, y);
      const normalY = y / (2 * distance);
      expect(reflected[0] + normalY * reflected[1]).toBeCloseTo(-1, 12);
      expect(Math.hypot(...reflected)).toBeCloseTo(1, 12);
      expect(hitX + reflected[0] * reflectedLength).toBeCloseTo(focusX, 12);
      expect(y + reflected[1] * reflectedLength).toBeCloseTo(0, 12);
      expect(pathLength).toBeCloseTo(parabolaVertexCm + distance, 12);
    }
  }
  expect(parabolicReflectionAt(2, 2)).toMatchObject({ hitX: 4.5, focusX: 3, reflectedLength: 2.5, pathLength: 7 });
});
