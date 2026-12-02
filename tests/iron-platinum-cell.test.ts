import { expect, it } from "vitest";
import { ironPlatinumCellFigure } from "../src/learning/ironPlatinumCell";

it("separates the oxidation, wire, and two salt bridge directions", () => {
  const frames = [0, 1, 2].map((step) => ironPlatinumCellFigure.draw(0, step));
  const [electrodes, wire, bridge] = frames;
  expect(electrodes.readout?.[0]).toContain("Fe katısı yükseltgenir");
  expect(electrodes.readout?.[1]).toContain("Fe³⁺, Fe²⁺’ye indirgenir.");
  expect(wire.readout?.[1]).toBe("E° = 0,771 − (−0,440) = 1,211 V.");
  expect(wire.els.filter((element) => element.k === "vec").map(({ a, b }) => Math.sign(b[0] - a[0]))).toEqual([1]);
  expect(bridge.els.filter((element) => element.k === "vec").map(({ a, b }) => Math.sign(b[0] - a[0]))).toEqual([-1, 1]);
});
