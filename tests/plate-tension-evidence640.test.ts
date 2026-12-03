import { expect, it } from "vitest";
import { plateTensionAt, plateTensionTitle } from "../src/learning/plateTensionEvidence";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigureDefinition } from "../src/learning/sectionFigures/registry";

it("keeps the sum of the horizontal and vertical forces zero", () => {
  for (const weight of [0, 0.25, 0.5, 1, 1.5, 2]) {
    const state = plateTensionAt(weight);
    expect(state.tensionX + 1).toBe(0);
    expect(state.tensionY - weight).toBe(0);
    expect(state.tension).toBeCloseTo(Math.sqrt(1 + weight ** 2));
  }
  expect(plateTensionAt(0)).toMatchObject({ angleFromVertical: 90, tension: 1 });
  expect(plateTensionAt(1).angleFromVertical).toBe(45);
  expect(plateTensionAt(2).angleFromVertical).toBeCloseTo(26.565, 3);
});

it("retains the idealized horizontal limit and the same worked example in both study surfaces", () => {
  const lesson = "duzgun-alan-paralel-levhalar";
  const figure = sectionFigureDefinition(lesson, plateTensionTitle)!;
  const zero = figure.draw(0, 0);
  expect(zero.els.some(label => label.k === "text" && label.s === "mg")).toBe(false);
  expect(zero.readout?.[0]).toContain("düşeyle açı 90°");
  expect(figure.draw(1, 0).readout?.[0]).toContain("düşeyle açı 45°");
  expect(studyGuide(lesson)?.sections.find(section => section.title === plateTensionTitle)?.figureTitle).toBe(plateTensionTitle);
  expect(studyCheatSheet("detail-378")?.sections.find(section => section.title === plateTensionTitle)?.figureTitle).toBe(plateTensionTitle);
  expect(studyCheatSheet("detail-378")?.examples.find(example => example.title === "Yatay alanda boncuğu tutan ipin açısı")?.stepFigures?.[1]).toBe(plateTensionTitle);
});
