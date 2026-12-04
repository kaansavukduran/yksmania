import { expect, it } from "vitest";
import { sourceVectorArrows, vectorSumCases } from "../src/learning/mebiVectorRelations";

it("uses the displacement, not the position, of each source arrow", () => {
  const displacement = Object.values(sourceVectorArrows).map(({ from, to }) => [to[0] - from[0], to[1] - from[1]]);
  expect(displacement).toEqual([[1, 0], [1, 0], [0, -1], [-2, 0], [-1, 0]]);
  expect(new Set(Object.values(sourceVectorArrows).map(({ from }) => from.join(","))).size).toBe(5);
  expect(vectorSumCases.map(({ a, b }) => a + b)).toEqual([8, -2, 0]);
});
