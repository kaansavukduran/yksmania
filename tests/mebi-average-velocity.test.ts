import { describe, expect, it } from "vitest";
import { intervalVelocity, plottedPosition, velocityStartTimes } from "../src/learning/mebiAverageVelocity";

describe("average velocity on a position-time curve", () => {
  it("derives both endpoints and elapsed time from their graph coordinates", () => {
    expect([1, 3, 4, 5, 6, 7].map(plottedPosition)).toEqual([2, 6, 5, 4, 4.5, 8]);
    expect(intervalVelocity(3, 5)).toEqual({ startPosition: 6, endPosition: 4, change: -2, elapsed: 2, velocity: -1 });
  });

  it("gives the corresponding sign for every selectable start and end", () => {
    const pairs = velocityStartTimes.map(start => [4, 5, 6, 7].map(end => intervalVelocity(start, end).velocity));
    expect(pairs).toEqual([[1, .5, .5, 1], [-1, -1, -.5, .5]]);
  });
});
