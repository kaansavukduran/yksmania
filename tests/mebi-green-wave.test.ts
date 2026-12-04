import { describe, expect, it } from "vitest";
import { greenWaveArrival } from "../src/learning/mebiGreenWave";

describe("green wave timing model", () => {
  it("lands on both opening times at the coordinated speed", () => {
    expect(greenWaveArrival(70, 0)).toMatchObject({ distance: 350, arrival: 18, start: 18, withinWindow: true });
    expect(greenWaveArrival(70, 1)).toMatchObject({ distance: 700, arrival: 36, start: 36, withinWindow: true });
  });

  it("treats the closing time as outside the window", () => {
    expect(greenWaveArrival(60, 0)).toMatchObject({ arrival: 21, withinWindow: true });
    expect(greenWaveArrival(60, 1)).toMatchObject({ arrival: 42, end: 42, withinWindow: false });
    expect(greenWaveArrival(50, 0)).toMatchObject({ arrival: 25.2, withinWindow: false });
  });
});
