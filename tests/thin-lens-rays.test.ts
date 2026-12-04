import { expect, it } from "vitest";
import { lensRaysCases, thinLensRayAt } from "../src/learning/mebiLensRays";

it("places real crossings, virtual crossings and axial rays on the correct side of a thin lens", () => {
  const expected = [6, null, 12, 0, -6, 9, -6, null, -12, -24 / 7, 0];
  expect(lensRaysCases).toHaveLength(expected.length);
  for (const [i, crossing] of expected.entries()) {
    const { lensHeight, incomingSlope, outgoingSlope, outgoingCrossing, selected } = thinLensRayAt(i);
    if (selected.throughCenter) expect(outgoingSlope).toBe(incomingSlope);
    if (crossing === null) {
      expect(outgoingCrossing).toBeNull();
      expect(outgoingSlope).toBeCloseTo(0, 12);
    } else {
      expect(outgoingCrossing).toBeCloseTo(crossing, 10);
      expect(lensHeight + outgoingSlope * crossing).toBeCloseTo(0, 10);
    }
    if (selected.incomingCrossing !== null) {
      expect(lensHeight + incomingSlope * selected.incomingCrossing).toBeCloseTo(0, 10);
    }
  }
});
