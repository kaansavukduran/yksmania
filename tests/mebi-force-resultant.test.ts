import { expect, it } from "vitest";
import { forceResultantAt } from "../src/learning/mebiForceResultant";

it("adds same-direction forces and computes acceleration from the net", () => {
  expect(forceResultantAt(5, false)).toEqual({ secondForce: 5, net: 13, acceleration: 6.5 });
});

it("balances same-target opposite forces and changes direction when the left force is larger", () => {
  expect(forceResultantAt(8, true)).toEqual({ secondForce: -8, net: 0, acceleration: 0 });
  expect(forceResultantAt(12, true)).toEqual({ secondForce: -12, net: -4, acceleration: -2 });
});
