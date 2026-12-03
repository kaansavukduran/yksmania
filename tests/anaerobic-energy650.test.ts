import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { academyAytCellRespiration } from "../src/learning/academyAytCellRespiration";
import { anaerobicEnergyTitle } from "../src/learning/anaerobicEnergyEvidence";
import { anaerobicEnergyFigure } from "../src/learning/sectionFigures/anaerobicEnergyEvidenceFigure";

it("shows direct phosphate transfer, nitrate acceptance and ATP synthase in separate frames", () => {
  const labels = [0, 1, 2].map((step) => anaerobicEnergyFigure.draw(0, step).els
    .filter((element) => element.k === "text")
    .map((element) => element.s));
  expect(labels[0]).toEqual(expect.arrayContaining(["Fosfatlı ara ürün", "ADP", "ATP"]));
  expect(labels[0]).not.toContain("ETS");
  expect(labels[1]).toEqual(expect.arrayContaining(["ETS", "Nitrat (NO₃⁻)"]));
  expect(labels[1]).not.toContain("ATP sentaz");
  expect(labels[2]).toEqual(expect.arrayContaining(["ATP sentaz", "ADP + Pᵢ → ATP"]));
});

it("connects the new energy model to the existing lesson, sheet and story", () => {
  for (const content of [studyGuide("solunum-oksijensiz-alicilar"), studyCheatSheet("detail-339")]) {
    expect(content?.sections.find((section) => section.title === anaerobicEnergyTitle)?.figureTitle).toBe(anaerobicEnergyTitle);
  }
  expect(academyAytCellRespiration.find(({ id }) => id === "elektron-zincirinin-son-durak-etiketi")?.relatedActivity?.figureTitle)
    .toBe(anaerobicEnergyTitle);
});
