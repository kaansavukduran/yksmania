import { expect, test } from "vitest";
import { chargedPairAt } from "../src/learning/chargedPairForces";

test.each([[0, -1], [1, -1], [2, 1]])("işaret durumu %s iki kuvvetin yönünü belirler", (pair, direction) => {
  const near = chargedPairAt(pair, 20);
  const far = chargedPairAt(pair, 40);
  expect(near.forceK).toBeCloseTo(direction * 0.45, 10);
  expect(near.forceL).toBeCloseTo(-direction * 0.45, 10);
  expect(far.forceK).toBeCloseTo(near.forceK / 4, 10);
  expect(far.forceL).toBeCloseTo(near.forceL / 4, 10);
});
