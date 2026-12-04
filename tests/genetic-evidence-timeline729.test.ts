import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { geneticEvidenceCases, geneticEvidenceTitle } from "../src/learning/geneticEvidenceTimeline";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps five different historical conclusions in the lesson and review sheet", () => {
  expect(geneticEvidenceCases.map(item => item.year)).toEqual(["1869", "1928", "1944", "1952", "1953"]);
  for (const reader of [studyGuide("kalitim-molekulu-kesfi"), studyCheatSheet("detail-329")]) {
    const section = reader?.sections.find(item => item.title === geneticEvidenceTitle);
    expect(section?.figureTitle).toBe(geneticEvidenceTitle);
    expect(section?.table?.rowHeaders).toBe(true);
    expect(section?.table?.rows).toHaveLength(5);
  }
  const figure = sectionFigures["kalitim-molekulu-kesfi"][geneticEvidenceTitle];
  for (const [step, item] of geneticEvidenceCases.entries()) {
    const frame = figure.draw(0, step);
    const text = frame.els.flatMap(element => element.k === "text" ? [element.s] : []);
    expect(text).toEqual(expect.arrayContaining([item.year, ...item.evidence.split("\n"), ...item.conclusion.split("\n")]));
    expect(frame.readout).toEqual([item.question, item.detail]);
  }
});
