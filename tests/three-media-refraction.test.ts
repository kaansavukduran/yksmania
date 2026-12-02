import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";
import { highIndices, incidence, mediaTransition, threeMediaExampleTitle, threeMediaFigure, threeMediaTitle } from "../src/learning/threeMediaRefraction";

it("holds both source observations while the last path crosses the critical boundary", () => {
  expect(highIndices.every((index) => index > 1.2)).toBe(true);
  for (let variant = 0; variant < highIndices.length; variant++) {
    expect(mediaTransition(0, variant).angle).toBeLessThan(incidence);
    expect(mediaTransition(1, variant).angle).toBeGreaterThan(incidence);
  }
  expect(highIndices.map((_, variant) => mediaTransition(2, variant).kind))
    .toEqual(["transmitted", "critical", "total"]);
  expect(mediaTransition(2, 0).angle).toBeGreaterThan(incidence);
  expect(mediaTransition(2, 1).angle).toBeCloseTo(90, 9);
  expect(mediaTransition(2, 2).angle).toBeNull();
  const heights = highIndices.map((_, variant) => threeMediaFigure.draw(0, 2 + variant).els
    .filter((element) => element.k === "vec")[1].b[1]);
  expect(heights[0]).toBeLessThan(0);
  expect(heights[1]).toBeCloseTo(0, 9);
  expect(heights[2]).toBeGreaterThan(0);
});

it("preserves the original answer and puts the three rays in the study sheet", () => {
  expect(osymRows.find(({ y, e, test, q }) => y === 2018 && e === "TYT" && test === "Fen Bilimleri" && q === 7))
    .toMatchObject({ a: "E", physicalPage: 36, topic: "detail-135" });
  const sheet = studyCheatSheet("detail-135");
  expect(sheet?.sections.find(({ title }) => title === threeMediaTitle)?.table?.rows).toHaveLength(3);
  expect(sheet?.examples.find(({ title }) => title === threeMediaExampleTitle)?.stepFigures).toContain(threeMediaTitle);
});
