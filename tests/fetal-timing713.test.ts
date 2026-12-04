import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { cordBloodTitle, fetalStages, fetalTimingTitle } from "../src/learning/fetalTiming";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("draws the same developmental events on the two example time scales", () => {
  const figure = sectionFigures["ureme-embriyonik-gelisim"][fetalTimingTitle];
  expect(fetalStages.map(stage => stage.gestation)).toEqual([10, 16, 24]);
  for (const [index, stage] of fetalStages.entries()) {
    const frame = figure.draw(0, index);
    const labels = frame.els.flatMap(item => item.k === "text" ? [item.s] : []);
    expect(labels).toEqual(expect.arrayContaining([`${stage.gestation}. hafta`, `Yaklaşık ${stage.gestation - 2}. hafta`]));
    expect(frame.readout).toEqual([stage.detail]);
  }
  expect(fetalStages[2].detail).toContain("İdrar üretimi bu haftada başlamaz.");
});

it("shares the two time scales and cord blood explanation with the cheat-sheet reader", () => {
  for (const reader of [studyGuide("ureme-embriyonik-gelisim"), studyCheatSheet("detail-325")]) {
    const timing = reader?.sections.find(section => section.title === fetalTimingTitle);
    expect(timing?.table?.rows[0]).toEqual(["Fetal döneme geçiş", "10", "8"]);
    expect(timing?.table?.rows[2]).toEqual(["Büyüme sürüyor", "24", "22"]);
    expect(reader?.sections.some(section => section.title === cordBloodTitle)).toBe(true);
  }
});
