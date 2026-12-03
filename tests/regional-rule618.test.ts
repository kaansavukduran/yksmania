import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { regionalRuleExampleTitle, regionalRuleFigure, regionalRuleSupplement, regionalRuleTitle } from "../src/learning/regionalRuleEvidence";
import { osymRows } from "../src/learning/osym";

it("maps each of the three documentary clues to the matching authority and action", () => {
  expect(regionalRuleFigure.steps).toEqual(["Bölge idaresi", "Para basımı", "Dış ilişkiler"]);
  expect(regionalRuleSupplement.table?.rows).toHaveLength(3);
  for (const [index, row] of regionalRuleSupplement.table!.rows.entries()) {
    expect(regionalRuleFigure.draw(0, index).readout).toEqual(row.slice(1));
  }
  expect(osymRows.find(({ e, y, test, q }) => e === "TYT" && y === 2026 && test === "Sosyal Bilimler" && q === 2))
    .toMatchObject({ subject: "tyt-tarih", topic: "detail-231", physicalPage: 17, a: "E" });
});

it("carries the three figure steps into the same lesson and separate Kopya Kağıdı", () => {
  const guide = studyGuide("turklerin-islamiyeti-kabulu")!;
  const sheet = studyCheatSheet("detail-231")!;
  for (const surface of [guide, sheet]) {
    expect(surface.sections.find(({ title }) => title === regionalRuleTitle)?.figureTitle).toBe(regionalRuleTitle);
  }
  expect(guide.examples.find(({ title }) => title === regionalRuleExampleTitle)?.steps.map(({ figureTitle }) => figureTitle))
    .toEqual(Array(3).fill(regionalRuleTitle));
  expect(sheet.examples.find(({ title }) => title === regionalRuleExampleTitle)?.stepFigures)
    .toEqual(Array(3).fill(regionalRuleTitle));
});
