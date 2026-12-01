import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { faradayCopper, faradayCopperExampleTitle, faradayCopperTitle } from "../src/learning/faradayCopper";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps the charge and deposit equal when current doubles and time halves", () => {
  const baseline = faradayCopper(2, 30);
  const equal = faradayCopper(4, 15);
  const doubled = faradayCopper(4, 30);
  expect(baseline.charge).toBe(3_600);
  expect(equal.charge).toBe(baseline.charge);
  expect(equal.copperMoles).toBeCloseTo(3_600 / 193_000, 10);
  expect(equal.massGrams).toBe(baseline.massGrams);
  expect(baseline.massGrams).toBeCloseTo(1.184456, 5);
  expect(doubled.charge).toBe(7_200);
  expect(doubled.massGrams).toBeCloseTo(2 * baseline.massGrams, 10);
  const figure = sectionFigures["faraday-yasalari"][faradayCopperTitle];
  const caption = (value: number, step: number) => figure.draw(value, step).readout?.at(-1);
  expect(caption(30, 0)).toBe(caption(15, 1));
  expect(caption(30, 1)).toContain("2,37 g");
  const circuit = figure.draw(30, 0).els.filter((el) => el.k === "seg");
  const poles = circuit.filter(({ a, b }) => a[0] === b[0] && (a[0] === 2.2 || a[0] === 2.8));
  expect(poles).toHaveLength(2);
  expect(Math.abs(poles[1].a[1] - poles[1].b[1])).toBeGreaterThan(Math.abs(poles[0].a[1] - poles[0].b[1]));
});

it("shares the table and solved illustration between the guide and the separate sheet", () => {
  const lesson = "faraday-yasalari";
  const guide = studyGuide(lesson)!;
  const sheet = studyCheatSheet("detail-443")!;
  const table = guide.sections.find(({ title }) => title === faradayCopperTitle)?.table;
  expect(table?.rows).toEqual([
    ["2", "15", "1800", "0,59"],
    ["2", "30", "3600", "1,18"],
    ["4", "15", "3600", "1,18"],
    ["4", "30", "7200", "2,37"],
  ]);
  expect(sheet.sections.find(({ title }) => title === faradayCopperTitle)?.table).toEqual(table);
  expect(sheet.examples.find(({ title }) => title === faradayCopperExampleTitle)?.stepFigures)
    .toEqual([undefined, undefined, faradayCopperTitle]);
  expect(lessonGuides.get(lesson)?.examples.some(({ title }) => title === faradayCopperExampleTitle)).toBe(false);
});
