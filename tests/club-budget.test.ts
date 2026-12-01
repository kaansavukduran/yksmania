import { expect, it } from "vitest";
import { clubBudget, clubBudgetTitle } from "../src/learning/clubBudget";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("changes the one-time expense only in October and carries the difference into the next month", () => {
  const baseline = clubBudget();
  const noExtras = clubBudget(0);
  expect(baseline.map(({ income, expense, difference, balance }) => [income, expense, difference, balance])).toEqual([
    [1850, 1100, 750, 750], [1250, 1700, -450, 300], [1500, 1100, 400, 700],
  ]);
  expect(noExtras.map(({ expense, balance }) => [expense, balance])).toEqual([[1100, 750], [1100, 900], [1100, 1300]]);
  const figure = sectionFigures["kar-zarar-problemleri"][clubBudgetTitle];
  expect(figure.draw(600, 1).readout).toContain("Aylık fark -450 TL. Ay sonu bakiye 300 TL.");
  expect(figure.draw(0, 2).readout).toContain("Aylık fark 400 TL. Ay sonu bakiye 1.300 TL.");
  const sheet = studyCheatSheet("detail-214")!;
  expect(sheet.sections.find(({ figureTitle }) => figureTitle === clubBudgetTitle)?.table?.rows[1])
    .toEqual(["Ekim", "1.250", "1.700", "-450", "300"]);
  expect(sheet.examples[0].stepFigures?.[0]).toBe(clubBudgetTitle);
});
