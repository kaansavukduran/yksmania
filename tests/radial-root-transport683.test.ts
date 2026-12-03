import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { radialTransportSteps, radialTransportTitle, rootResourcesTitle } from "../src/learning/radialRootTransport";
import { radialRootTransportFigure } from "../src/learning/sectionFigures/radialRootTransportFigure";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("shows both paths with the selective barrier and a final xylem step", () => {
  expect(radialRootTransportFigure.steps).toEqual(["Doku sırası", "Simplast yolu", "Apoplast yolu", "Ksileme geçiş"]);
  const frames = radialTransportSteps.map((step, index) => {
    const frame = radialRootTransportFigure.draw(0, index);
    expect(frame.readout).toEqual([step.explanation, step.detail]);
    return frame.els;
  });
  const dashedWall = (step: number) => frames[step].filter(el => el.k === "seg" && el.dash && el.tone === "warn");
  expect([0, 1, 2, 3].map(step => dashedWall(step).length)).toEqual([0, 0, 3, 3]);
  const crossings = frames[2].filter(el => el.k === "vec" && el.tone === "warn");
  expect(crossings).toHaveLength(2);
  expect(crossings[0]).toMatchObject({ a: [149, -268], b: [184, -268] });
  expect(frames[3].filter(el => el.k === "vec" && el.b[1] < -386)).toHaveLength(2);
});

it("connects the interactive diagram and resource table to both student readers", () => {
  const id = "bitki-madde-tasinmasi";
  expect(sectionFigures[id][radialTransportTitle]).toBe(radialRootTransportFigure);
  for (const reader of [studyGuide(id), studyCheatSheet("detail-349")]) {
    const sections = reader?.sections ?? [];
    expect(sections.find(section => section.title === radialTransportTitle)?.figureTitle).toBe(radialTransportTitle);
    const table = sections.find(section => section.title === rootResourcesTitle)?.table;
    expect(table?.rowHeaders).toBe(true);
    expect(table?.rows.map(row => row[0])).toEqual(["Su", "Makroelement", "Mikroelement"]);
  }
});
