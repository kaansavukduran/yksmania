import { expect, it } from "vitest";
import { sourcePolarityModels, sourcePolarityVectors } from "../src/learning/mebiWaterBoranePolarity";
import { mebiWaterBoraneFigure } from "../src/learning/sectionFigures/mebiWaterBoraneFigure";

it("derives the vector sum and the number of visible charges from the geometries", () => {
  const [water, borane] = sourcePolarityModels;
  expect(water.bondAngle).toBe(104.5);
  expect(borane.bondAngle).toBe(120);
  expect(sourcePolarityVectors(water).sum[0]).toBe(0);
  expect(sourcePolarityVectors(water).sum[1]).toBeCloseTo(2 * Math.cos(52.25 * Math.PI / 180), 9);
  expect(sourcePolarityVectors(borane).sum).toEqual([0, 0]);
  expect(mebiWaterBoraneFigure.draw(0, 0).els.filter(({ k }) => k === "circle")).toHaveLength(4);
  expect(mebiWaterBoraneFigure.draw(0, 0).readout?.[0]).toContain("net dipol kalır");
  expect(mebiWaterBoraneFigure.draw(0, 1).readout?.[0]).toContain("toplamda sıfırdır");
});
