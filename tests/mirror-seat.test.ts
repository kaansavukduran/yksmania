import { expect, it } from "vitest";
import { mirrorSeat, stops } from "../src/learning/mirrorSeat";

it("uses the same reflection point for both legs and clips only the intercepted leg", () => {
  for (const [index] of stops.entries()) {
    const open = mirrorSeat(index, false);
    const closed = mirrorSeat(index, true);
    const x = [78,106,134,162,190][index];
    expect(open.point).toEqual({ x, y: 190 });
    expect(open.point).toEqual(closed.point);
    expect((x - 50) / 148).toBeCloseTo((open.eye.x - x) / 74, 10);
    expect(Math.tan(open.angle)).toBeCloseTo((x - 50) / 148, 10);
    expect(open.reason).toBe(index === 0 ? "outside" : "visible");
    expect(closed.reason).toBe(["outside", "visible", "after", "visible", "before"][index]);
    expect(closed.hit).toEqual(index === 2 || index === 4 ? { x: 155, y: 153 } : null);
  }
  for (const index of [-1, 2.5, 5, NaN]) expect(() => mirrorSeat(index, true)).toThrow(RangeError);
});
