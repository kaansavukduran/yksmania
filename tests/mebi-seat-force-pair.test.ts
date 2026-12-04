import { expect, it } from "vitest";
import { seatForcePairAt } from "../src/learning/mebiSeatForcePair";

it("makes the forces equal and opposite on different palms and removes the pair after separation", () => {
  expect(seatForcePairAt(12, 0)).toEqual({ onA: -12, onB: 12 });
  expect(seatForcePairAt(16, 0)).toEqual({ onA: -16, onB: 16 });
  expect(seatForcePairAt(16, 1)).toEqual({ onA: 0, onB: 0 });
});
