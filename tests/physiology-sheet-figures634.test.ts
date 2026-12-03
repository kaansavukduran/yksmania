import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigureDefinition } from "../src/learning/sectionFigures/registry";
import { physiologyStudySheetFigures } from "../src/learning/physiologyStudySheetFigures";

it.each(physiologyStudySheetFigures)("pairs the same lesson and study-sheet figure on %s", (topic, lesson, title) => {
  const guideSection = studyGuide(lesson)!.sections.find(section => section.title === title)!;
  const sheet = studyCheatSheet(topic)!;
  const figure = sectionFigureDefinition(lesson, title)!;
  expect(sheet.lessonId).toBe(lesson);
  expect(sheet.sections.find(section => section.title === title)).toMatchObject({
    figureTitle: title, text: expect.arrayContaining([guideSection.paragraphs[0]]),
  });
  expect(Boolean(figure.param || figure.steps?.length || figure.picks?.length)).toBe(true);
});
