import { expect, test } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { originInterpretationsExample, originInterpretationsFigure, originInterpretationsSection, originInterpretationsTitle } from "../src/learning/ottomanOriginInterpretations";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

test("preserves the event model while the three recorded interpretations change", () => {
  expect(originInterpretationsFigure.steps).toEqual(["Paul Wittek", "Mehmet Fuad Köprülü", "Halil İnalcık"]);
  for (const [index, marker] of ["gaza anlayışı", "Anadolu’nun Türk-İslam", "Türkmen göçleri"].entries()) {
    const frame = originInterpretationsFigure.draw(0, index);
    expect(JSON.stringify(frame.els)).toContain("Koyunhisar");
    expect(JSON.stringify(frame.els)).toContain("1302");
    expect(frame.readout?.[0]).toContain(marker);
  }
  expect(sectionFigures["osmanli-kurulus-siyaseti"]?.[originInterpretationsTitle]).toBeDefined();
  const guide = studyGuide("osmanli-kurulus-siyaseti")!;
  const sheet = studyCheatSheet("detail-233")!;
  for (const reader of [guide, sheet]) {
    const section = reader.sections.find(({ title }) => title === originInterpretationsTitle);
    expect(section?.table).toEqual(originInterpretationsSection.table);
    expect(section?.figureTitle).toBe(originInterpretationsTitle);
    expect(reader.examples.some(({ title }) => title === originInterpretationsExample.title)).toBe(true);
  }
});
