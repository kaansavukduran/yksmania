import { expect, it } from "vitest";
import { threeForcesAt } from "../src/learning/mebiThreeForces";

it("compares three net forces on the same mass over the same time", () => {
  expect([0, 1, 2].map(index => threeForcesAt(index, 2))).toEqual([
    { force: 2, acceleration: 1, velocity: 2, displacement: 2 },
    { force: 4, acceleration: 2, velocity: 4, displacement: 4 },
    { force: 6, acceleration: 3, velocity: 6, displacement: 6 },
  ]);
});

it("scales velocity with time and displacement with its square", () => {
  const first = threeForcesAt(1, 1);
  const second = threeForcesAt(1, 2);
  expect(second.velocity).toBe(2 * first.velocity);
  expect(second.displacement).toBe(4 * first.displacement);
});
