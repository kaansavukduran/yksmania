import { expect, it } from "vitest";
import { functionTransformationAt, functionTransformationFigure } from "../src/learning/sectionFigures/functionTransformations";
import { functionTransformationTitle } from "../src/learning/functionTransformationTeaching";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it.each([
  [0, [1, 3], "(−2; 3]"], [1, [3, 1], "(0; 5]"],
  [2, [1, 2], "(−2; 3]"], [3, [0.5, 1], "(−1; 1,5]"],
  [4, [1, -1], "(−2; 3]"], [5, [-1, 1], "[−3; 2)"],
] as const)("moves the tracked point and carries the endpoints in rule %i", (step, image, interval) => {
  const model = functionTransformationAt(1, step);
  expect(model.point).toEqual([1, 1]);
  expect(model.image).toEqual(image);
  expect(model.interval.replaceAll("-", "−")).toBe(interval);
  const frame = functionTransformationFigure.draw(1, step);
  const endpoints = frame.els.flatMap((el) =>
    el.k === "pt" && el.tone === "a" ? [[el.p, !!el.hollow]] : []);
  expect(endpoints.slice(0, 2)).toEqual([
    [model.transformed[0], true], [model.transformed[2], false],
  ]);
});

it("keeps the shared reflection point still and carries the figure to the Kopya Kağıdı", () => {
  const reflection = functionTransformationAt(0, 5);
  expect(reflection.image[0] === reflection.point[0]).toBe(true);
  expect(reflection.image[1]).toBe(reflection.point[1]);
  expect(functionTransformationFigure.draw(0, 5).readout?.join(" ")).toContain("Bu nokta yerinde kalır.");
  expect(studyCheatSheet("detail-463")?.sections).toContainEqual(expect.objectContaining({
    title: functionTransformationTitle, figureTitle: functionTransformationTitle,
  }));
});
