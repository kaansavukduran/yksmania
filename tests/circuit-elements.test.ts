import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { circuitElementObservation, circuitElementsExampleTitle, circuitElementsSection, circuitElementsTable, circuitElementsTitle } from "../src/learning/circuitElements";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("models opposite frequency responses and the three steady direct current conditions", () => {
  const measure = (element: number) => [0, 1, 2].map((source) => circuitElementObservation(element, source).relativeCurrent);
  expect(measure(0)).toEqual([1, 1, 1]);
  const [coilDc, coilLow, coilHigh] = measure(1);
  const [capacitorDc, capacitorLow, capacitorHigh] = measure(2);
  expect(coilDc).toBe(1);
  expect(coilHigh).toBeLessThan(coilLow);
  expect(capacitorDc).toBe(0);
  expect(capacitorLow).toBeGreaterThan(0);
  expect(capacitorHigh).toBeGreaterThan(capacitorLow);
  expect(coilLow).toBe(capacitorHigh);
  expect(coilHigh).toBe(capacitorLow);
  const figure = sectionFigures["alternatif-akim"][circuitElementsTitle];
  expect(figure.draw(0, 2).els.some((el) => el.k === "poly" && el.fill === "b")).toBe(false);
  expect(figure.draw(2, 2).els.some((el) => el.k === "poly" && el.fill === "b")).toBe(true);
});

it("links the controls and the first frequency worked example from both routes", () => {
  const guide = studyGuide("alternatif-akim")!;
  expect(guide.sections.find(({ title }) => title === circuitElementsSection)).toMatchObject({ figureTitle: circuitElementsTitle });
  expect(guide.examples[1].title).toBe(circuitElementsExampleTitle);
  const sheet = studyCheatSheet("detail-383")!;
  expect(sheet.sections.find(({ title }) => title === circuitElementsSection)).toMatchObject({
    figureTitle: circuitElementsTitle, table: circuitElementsTable,
  });
  expect(sheet.examples[1].stepFigures).toEqual([circuitElementsTitle, undefined, undefined]);
});
