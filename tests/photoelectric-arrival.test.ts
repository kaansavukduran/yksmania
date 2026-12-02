import { expect, it } from "vitest";
import { electronPathEnd, photoelectricArrivalFigure, photoelectricArrivalSupplement } from "../src/learning/photoelectricArrival";

it("separates emission, the turning point, and anode arrival", () => {
  expect(photoelectricArrivalSupplement.table?.rows).toEqual([
    ["2,1 eV", "0 V", "Hayır", "Hayır"],
    ["3,2 eV", "−1 V", "Evet", "Hayır"],
    ["3,6 eV", "−1 V", "Evet", "Evet"],
  ]);
  expect(electronPathEnd(0.8, -1)).toBeCloseTo(1.2);
  expect(electronPathEnd(1.2, -1)).toBe(2);
  expect(electronPathEnd(1, -1)).toBe(2);
  const [dark, stopped, arriving] = [0, 1, 2].map((step) => photoelectricArrivalFigure.draw(0, step));
  expect(dark.readout).toContain("Katottan elektron kopmaz. Akım yok.");
  expect(dark.els.filter(({ k }) => k === "vec")).toHaveLength(1);
  expect(stopped.els.filter(({ k }) => k === "vec")).toHaveLength(3);
  expect(arriving.readout).toContain("En hızlı elektron anoda 0,2 eV ile ulaşır. Bu modelde akım var.");
});
