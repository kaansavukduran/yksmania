import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { oogenesisStages, oogenesisTimelineTitle } from "../src/learning/oogenesisTimeline";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps the waiting stages and chromosome counts in sync with the cell drawings", () => {
  const figure = sectionFigures["ureme-gametogenez"][oogenesisTimelineTitle];
  expect(oogenesisStages.map(stage => stage.count)).toEqual(["2n, 4C", "2n, 4C", "n, 2C", "n, 2C", "n, 1C", "2n, 2C"]);
  for (const [index, stage] of oogenesisStages.entries()) {
    const frame = figure.draw(0, index);
    const labels = frame.els.flatMap(item => item.k === "text" ? [item.s] : []);
    expect(labels).toEqual(expect.arrayContaining([stage.follicle, stage.cell, stage.count, stage.arrest]));
    expect(frame.els.filter(item => item.k === "circle" && item.tone === "warn")).toHaveLength([0, 0, 1, 1, 2, 2][index]);
  }
  expect(oogenesisStages[0].arrest).toBe("Profaz I");
  expect(oogenesisStages[3].arrest).toBe("Metafaz II");
});

it("puts the same distinction in the lesson and the cheat sheet", () => {
  for (const reader of [studyGuide("ureme-gametogenez"), studyCheatSheet("detail-323")]) {
    const sections = reader?.sections.filter(section => section.title === oogenesisTimelineTitle) ?? [];
    expect(sections.map(section => section.figureTitle)).toEqual([oogenesisTimelineTitle]);
    expect(sections[0].table?.rows[1]).toEqual(["Yumurtlanan ikincil oosit", "n, 2C", "Metafaz II’de bekler"]);
  }
});
