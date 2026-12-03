import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { physicsFiguresFluidsCircuits } from "../src/learning/sectionFigures/physicsFiguresFluidsCircuits";
import { buoyancyBalancedForces, buoyancyMethodExceptions, forceDirectionsFigure, forceDirectionsTitle } from "../src/learning/sourceBuoyancyMethods";

it("balances the absolute weights with the signed support in all three cases", () => {
  const cases = [0, 1, 2].map(buoyancyBalancedForces);
  expect(cases.map(({ buoyancy }) => buoyancy)).toEqual([8, 10, 9]);
  expect(cases.map(({ extraUp }) => extraUp)).toEqual([12, -7, -5]);
  for (const { weight, extraUp, buoyancy } of cases) {
    expect(buoyancy + extraUp).toBe(weight);
  }
});

it("links all four source comparisons to the subject's teaching diagram", () => {
  expect(physicsFiguresFluidsCircuits["sivilarin-kaldirma-kuvveti"][forceDirectionsTitle]).toBe(forceDirectionsFigure);
  for (const reader of [studyGuide("sivilarin-kaldirma-kuvveti"), studyCheatSheet("detail-126")]) {
    const section = reader?.sections.find(({ title }) => title === buoyancyMethodExceptions.title);
    expect(section?.figureTitle).toBe(forceDirectionsTitle);
    expect(section?.table?.rows.map((row) => row[0])).toEqual(["Serbest yüzme", "Batan hacim", "Düşey denge", "Yoğunluk"]);
  }
});
