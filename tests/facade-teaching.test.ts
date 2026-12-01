import { expect, it } from "vitest";
import { facadeExample, facadeFigureTitle, readingRoomFacades } from "../src/learning/facadeTeaching";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("uses the same façade data for observable symmetry and the retained worked example", () => {
  const [a, b] = readingRoomFacades;
  expect(2 * a.door + 1.4).toBe(10);
  expect(a.windows.map((window) => window.width)).toEqual([1.4, 1.4, 1.4, 1.4]);
  for (let i = 0; i < a.windows.length; i++) {
    expect(a.windows[i].start + a.windows[a.windows.length - 1 - i].start + a.windows[i].width).toBeCloseTo(a.width);
  }
  expect(b.windows[0].width).toBeGreaterThan(b.windows[1].width);
  const figure = sectionFigures["sanat-felsefesi"][facadeFigureTitle];
  expect(figure.alt).toContain(a.observation);
  expect(figure.alt).toContain(b.observation);
  const sheet = studyCheatSheet("detail-105")!;
  expect(sheet.sections.find(({ title }) => title === "Kent, mimari ve duyarlılık")?.figureTitle).toBe(facadeFigureTitle);
  expect(sheet.examples.find(({ title }) => title === facadeExample.title)?.stepFigures).toEqual([facadeFigureTitle, facadeFigureTitle]);
});
