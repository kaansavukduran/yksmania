import { expect, test } from "vitest";
import { reservoirLevels } from "../src/learning/reservoirPotentialAnalogy";

test("su korunur, açık vanada fark azalır ve dönüş pompası farkı sürdürür", () => {
  const closed = reservoirLevels(10, 0);
  expect(closed).toEqual({ left: 8, right: 2, difference: 6, flow: 0, pump: 0 });
  const open = reservoirLevels(10, 1);
  expect(open.left + open.right).toBeCloseTo(10, 10);
  expect(open.left).toBeCloseTo(5.02, 2);
  expect(open.right).toBeCloseTo(4.98, 2);
  expect(open.flow).toBeLessThan(reservoirLevels(0, 1).flow);
  expect(reservoirLevels(10, 2)).toEqual({ left: 8, right: 2, difference: 6, flow: 1.5, pump: 1.5 });
});
