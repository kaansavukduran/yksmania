import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { hillContactAt, hillContactLimit, hillContactTitle } from "../src/learning/hillContactEvidence";
import { hillContactFigure } from "../src/learning/sectionFigures/hillContactEvidenceFigure";

it("uses only the two actual vertical forces and stops the road constraint when the normal reaches zero", () => {
  expect(hillContactAt(0)).toEqual({ requiredAcceleration: 0, contact: true, ratio: 1 });
  expect(hillContactAt(10)).toEqual({ requiredAcceleration: 2, contact: true, ratio: 0.8 });
  expect(hillContactAt(15)).toEqual({ requiredAcceleration: 4.5, contact: true, ratio: 0.55 });
  expect(hillContactAt(hillContactLimit).ratio).toBeCloseTo(0);
  expect(hillContactAt(25)).toEqual({ requiredAcceleration: 12.5, contact: false, ratio: 0 });
  const vectors = (speed: number) => hillContactFigure.draw(speed, 0).els.filter((shape) => shape.k === "vec");
  expect(vectors(0).map(({ tone }) => tone)).toEqual(["warn", "a"]);
  expect(vectors(10).map(({ tone }) => tone)).toEqual(["warn", "c", "a"]);
  expect(vectors(25).map(({ tone }) => tone)).toEqual(["warn", "c"]);
});

it("includes the same model and a solved example in the lesson and study sheet", () => {
  const guide = studyGuide("cembersel-hareket")!;
  const sheet = studyCheatSheet("detail-385")!;
  for (const content of [guide, sheet]) {
    expect(content.sections.find(({ title }) => title === hillContactTitle)?.figureTitle).toBe(hillContactTitle);
  }
  const exampleTitle = "Tümsek tepesinde 15 m/s ile giden araç";
  expect(guide.examples.find(({ title }) => title === exampleTitle)?.steps[0].figureTitle).toBe(hillContactTitle);
  expect(sheet.examples.find(({ title }) => title === exampleTitle)?.stepFigures?.[0]).toBe(hillContactTitle);
});
