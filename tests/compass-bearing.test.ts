import { expect, test } from "vitest";
import { compassBearing, eastExampleBearing } from "../src/learning/compassBearing";
import { earthCompassQuestionFigures } from "../src/learning/earthCompassQuestion";

test("compass bearing preserves the east-positive convention and wraps north", () => {
  expect(eastExampleBearing).toBe(78);
  expect(compassBearing(90, 0)).toBe(90);
  expect(compassBearing(90, -12)).toBe(102);
  expect(compassBearing(3, 18)).toBe(345);
  expect(compassBearing(355, -10)).toBe(5);
  expect(compassBearing(90, 12.25)).toBe(77.75);
});

test("the visible Earth compass card is neutral until the solution reveal", () => {
  const { figure, hintFigure, stepFigures } = earthCompassQuestionFigures;
  expect(figure.labels?.map(label => label.text)).toEqual(["Coğrafi kuzey", "Bu bölge", "N", "S"]);
  expect(hintFigure.rows).toEqual([["Coğrafi konum", "Kuzey yakını"], ["Pusulanın dönen ucu", "N"]]);
  expect(stepFigures.map(figure => figure.title)).toEqual([
    "İğnenin N ucunun baktığı bölge", "N ucunu çeken bölgenin kutup niteliği", "İki bilgiyi birlikte kontrol et",
  ]);
});
