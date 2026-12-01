import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("preserves each blood group when switching the notation on the six genotype labels", () => {
  const title = "AB0 bir lokus, üç yaygın alel";
  const sheet = studyCheatSheet("detail-28")!;
  const section = sheet.sections.find((item) => item.title === title)!;
  expect(section.table?.rows).toEqual([
    ["AA", "IᴬIᴬ", "A"], ["AO", "Iᴬi", "A"],
    ["BB", "IᴮIᴮ", "B"], ["BO", "Iᴮi", "B"],
    ["AB", "IᴬIᴮ", "AB"], ["OO", "ii", "O"],
  ]);
  const figure = sectionFigures["kan-gruplari"][title];
  expect(figure.steps).toEqual(["Okul gösterimi", "Bilimsel gösterim"]);
  for (const step of [0, 1]) {
    const drawnLabels = figure.draw(0, step, -1).els.flatMap((element) => element.k === "text" ? [element.s] : []);
    for (const row of section.table!.rows) expect(drawnLabels).toContain(row[step]);
    for (const group of ["A", "B", "AB", "O"]) expect(drawnLabels).toContain(`${group} grubu`);
  }
});
