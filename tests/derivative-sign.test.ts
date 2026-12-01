import { expect, it } from "vitest";
import {
  derivativeExampleAt, derivativeFrom, derivativeSignExamples, derivativeSignTitle, derivativeTo,
} from "../src/learning/derivativeSign";
import { derivativeSignFigure } from "../src/learning/sectionFigures/derivativeSignFigure";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it.each([0, 1])("derives every movable tangent from the polynomial in mode %i", (mode) => {
  const model = derivativeSignExamples[mode];
  for (let x = derivativeFrom; x <= derivativeTo; x += 0.25) {
    const h = 0.00001;
    const numerical = (model.f(x + h) - model.f(x - h)) / (2 * h);
    const point = derivativeExampleAt(x, mode);
    expect(point.slope).toBeCloseTo(numerical, 6);
    const frame = derivativeSignFigure.draw(x, mode);
    const line = frame.els.find((el) => el.k === "seg" && el.dash && el.tone === "b");
    if (line?.k !== "seg") throw Error("Missing tangent");
    expect(line.b[0] + line.a[0]).toBeCloseTo(4 * x);
    expect(Math.sign(line.b[1] - line.a[1])).toBe(point.slope === 0 ? 0 : Math.sign(numerical));
  }
});

it("distinguishes the interior peak, the right-end maximum and a stationary inflection", () => {
  expect([-1.5, -1, 1, 2.5].map((x) => derivativeExampleAt(x, 0).value)).toEqual([1.125, 2, -2, 8.125]);
  expect([-1.25, 0, 1.25].map((x) => Math.sign(derivativeExampleAt(x, 0).slope))).toEqual([1, -1, 1]);
  expect([-0.25, 0, 0.25].map((x) => Math.sign(derivativeExampleAt(x, 1).slope))).toEqual([1, 0, 1]);
  expect(studyCheatSheet("detail-476")?.sections).toContainEqual(expect.objectContaining({
    figureTitle: derivativeSignTitle,
    table: expect.objectContaining({ rows: expect.arrayContaining([["2,5", "8,125", "15,75", "Sağ uç"]]) }),
  }));
});
