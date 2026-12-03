import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigureDefinition } from "../src/learning/sectionFigures/registry";
import { aytChemistryStudySheetFigures } from "../src/learning/aytChemistryStudySheetFigures";

it.each(aytChemistryStudySheetFigures)("pairs the same lesson and study-sheet figure on %s", (topic, lesson, title) => {
  const guideSection = studyGuide(lesson)!.sections.find(section => section.title === title)!;
  const sheet = studyCheatSheet(topic)!;
  const figure = sectionFigureDefinition(lesson, title)!;
  expect(sheet.lessonId).toBe(lesson);
  expect(sheet.sections.find(section => section.title === title)).toMatchObject({
    figureTitle: title, text: expect.arrayContaining([guideSection.paragraphs[0]]),
  });
  expect(Boolean(figure.param || figure.steps?.length || figure.picks?.length)).toBe(true);
});

it("uses consistent carbon dioxide triple-point values in the lesson and the figure", () => {
  const title = "Üçlü nokta tek bir T ve P çifti";
  const lesson = "ayt-gercek-gaz-faz";
  const section = studyGuide(lesson)!.sections.find(row => row.title === title)!;
  const figure = sectionFigureDefinition(lesson, title)!;
  expect(section.paragraphs.join(" ")).toContain("−56,6 °C");
  expect(figure.caption).toContain("−56,6 °C; 5,12 atm");
  expect(figure.draw(0, 1).readout?.[0]).toContain("5,12 atm");
  expect(figure.draw(0, 2).readout?.[0]).toContain("1 atm < 5,12 atm");
});

it("uses methane as the one-carbon endpoint of the open-chain formula", () => {
  const figure = sectionFigureDefinition("alkanlar", "Genel formülü bir ağaçtan çıkar")!;
  expect(figure.caption).toContain("Çizimdeki düz zincirde");
  expect(figure.draw(1, 0).readout?.[0]).toContain("CH₄");
  expect(figure.draw(8, 0).readout?.[0]).toContain("C₈H₁₈");
});
