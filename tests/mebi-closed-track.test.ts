import { describe, expect, it } from "vitest";
import { closedTrackSample, trackLength, trackStart } from "../src/learning/mebiClosedTrack";

describe("closed track with equal straights and semicircles", () => {
  it("returns to the same point after travelling the full perimeter", () => {
    expect(closedTrackSample(0)).toEqual({ position: trackStart, distance: 0, displacement: 0 });
    expect(closedTrackSample(100)).toEqual({ position: trackStart, distance: 12 + 4 * Math.PI, displacement: 0 });
  });

  it("passes the rightmost, opposite midpoint, and leftmost points at quarter intervals", () => {
    const expected = [[5, 0], [0, -2], [-5, 0]];
    for (const [index, progress] of [25, 50, 75].entries()) {
      const { position, distance } = closedTrackSample(progress);
      expect(position[0]).toBeCloseTo(expected[index][0]);
      expect(position[1]).toBeCloseTo(expected[index][1]);
      expect(distance).toBeCloseTo(trackLength * progress / 100);
    }
    expect(closedTrackSample(50).displacement).toBe(4);
  });
});
