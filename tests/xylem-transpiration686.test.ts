import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { transpirationPathSteps, transpirationPathTitle } from "../src/learning/xylemTranspirationEvidence";

it("keeps liquid flow upwards while tracing the three explanatory locations", () => {
  const id = "bitki-madde-tasinmasi";
  const figure = sectionFigures[id][transpirationPathTitle];
  expect(figure.steps).toEqual(["Yaprak", "Ksilem", "Kök"]);
  for (const [index, step] of transpirationPathSteps.entries()) {
    const frame = figure.draw(0, index);
    expect(frame.readout).toEqual([step.detail]);
    expect(frame.els).toContainEqual(expect.objectContaining({ k: "vec", a: [44, -371], b: [44, -181] }));
  }
  for (const reader of [studyGuide(id), studyCheatSheet("detail-349")]) {
    expect(reader?.sections.find(section => section.title === transpirationPathTitle)?.figureTitle).toBe(transpirationPathTitle);
  }
});
