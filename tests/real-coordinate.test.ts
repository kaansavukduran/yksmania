import { expect, it } from "vitest";
import { realCoordinateFigure, realCoordinatePair } from "../src/learning/realCoordinateGeometry";

it("represents a real value on a line and keeps the two coordinates in order on the plane", () => {
  expect(realCoordinateFigure.draw(-2, 0).readout).toContain("ℝ: P, sayı doğrusunda -2 değerine karşılık gelir.");
  expect(realCoordinatePair(-2)).toEqual([-2, 1.5]);
  expect(realCoordinatePair(-2, true)).toEqual([1.5, -2]);
  expect(realCoordinateFigure.draw(-2, 2).readout?.[1]).toBe("Q (1,5; -2). Sıra değişti, P ve Q ayrı noktalar.");
});

it("draws one marker when swapping two equal coordinates leaves the point unchanged", () => {
  const frame = realCoordinateFigure.draw(1.5, 2);
  expect(frame.els.filter((element) => element.k === "pt")).toHaveLength(1);
  expect(frame.readout?.[1]).toBe("Q (1,5; 1,5). İki koordinat eşit, P ve Q aynı nokta.");
});
