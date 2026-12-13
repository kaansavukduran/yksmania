import { expect, it } from "vitest";
import { builtInCheatSheets, studyCheatSheet } from "../src/learning/cheatsheetContent";
import { firstRowTitle, puppetRows } from "../src/learning/puppetRow";
import { mathStudySheetFigures } from "../src/learning/mathStudySheetFigures";
import { sectionFigureDefinition } from "../src/learning/sectionFigures/registry";

it.each(mathStudySheetFigures)("shows the existing mathematical figure beside the matching sheet section on %s", (topic, lesson, title) => {
  const before = builtInCheatSheets.get(topic)!;
  const after = studyCheatSheet(topic)!;
  expect(after.lessonId).toBe(lesson);
  expect(after.sections.find(section => section.title === title)).toMatchObject({ figureTitle: title });
  for (const { figureTitle: _, ...section } of before.sections) {
    const { figureTitle: _linked, ...preserved } = after.sections.find(item => item.title === section.title)!;
    expect(preserved).toEqual(section);
  }
  expect(after.examples).toEqual(expect.arrayContaining(before.examples));
  const figure = sectionFigureDefinition(lesson, title)!;
  expect(Boolean(figure.param || figure.steps?.length || figure.picks?.length)).toBe(true);
});

it("keeps the existing parity and factorial tables alongside the new figures", () => {
  expect(studyCheatSheet("detail-195")?.sections.find(section => section.title === "Negatif tam sayılarda da parite ve işaret tablosu")?.table?.rows).toHaveLength(8);
  expect(studyCheatSheet("detail-198")?.sections.find(section => section.title === "Sondaki sıfırlar ve 2 sayısı tablosu")?.table?.headers).toContain("Sondaki sıfır");
});

it("keeps the full puppet solution beside its drawing in a separate factorial sheet section", () => {
  const sections = studyCheatSheet("detail-198")!.sections;
  const panel = sections.filter(section => section.figureTitle === firstRowTitle);
  expect(panel).toHaveLength(1);
  expect(panel[0].title).not.toBe(firstRowTitle);
  expect(panel[0].text).toEqual([puppetRows.first.summary]);
  expect(sections.filter(section => section.title === firstRowTitle)).toHaveLength(1);
});
