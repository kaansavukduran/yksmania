import { expect, it } from "vitest";
import { microscopePowers } from "../src/learning/mebiBinocularMicroscope";

it.each([20, 30, 40, 50, 60, 70, 80])("conserves incoming light with %s percent reflected", reflected => {
  const { left, right } = microscopePowers(reflected);
  expect(right).toBe(reflected);
  expect(left + right).toBe(100);
  expect(left <= right).toBe(reflected >= 50);
  expect(left === right).toBe(reflected === 50);
});
