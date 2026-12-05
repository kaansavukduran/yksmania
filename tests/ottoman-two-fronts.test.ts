import { expect, test } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { ottomanTwoFrontsExample, ottomanTwoFrontsFigure, ottomanTwoFrontsTitle } from "../src/learning/ottomanTwoFronts";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

test("contrasts consequences by place with one chronology", () => {
  expect(ottomanTwoFrontsFigure.steps).toEqual(["Niğbolu", "Sivas", "Ankara"]);
  const data = ["batıdaki konumunu", "gerilimi artırdı", "merkezî otorite sarsıldı"];
  for (const [step, result] of data.entries()) {
    const frame = ottomanTwoFrontsFigure.draw(0, step);
    expect(frame.readout?.[0]).toContain(result);
    const visibleData = JSON.stringify(frame.els);
    for (const field of ["1396", "1400", "1402", "Rumeli", "Anadolu"]) expect(visibleData).toContain(field);
  }
  expect(sectionFigures["osmanli-kurulus-siyaseti"]?.[ottomanTwoFrontsTitle]).toBe(ottomanTwoFrontsFigure);
  for (const reader of [studyGuide("osmanli-kurulus-siyaseti")!, studyCheatSheet("detail-233")!]) {
    expect(reader.sections.find(({ title }) => title === ottomanTwoFrontsTitle)?.figureTitle).toBe(ottomanTwoFrontsTitle);
    expect(reader.examples.some(({ title }) => title === ottomanTwoFrontsExample.title)).toBe(true);
  }
});
