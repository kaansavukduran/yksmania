import { expect, it } from "vitest";
import { builtInCheatSheets, studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigureDefinition } from "../src/learning/sectionFigures/registry";
import { tytTurkishStudySheetFigures } from "../src/learning/tytTurkishStudySheetFigures";

it.each(tytTurkishStudySheetFigures)("keeps the text and binds its matching reviewed lesson figure on %s", (topicId, lessonId, title) => {
  const previous = builtInCheatSheets.get(topicId)!;
  const sheet = studyCheatSheet(topicId)!;
  const guideSection = studyGuide(lessonId)!.sections.find(section => section.title === title)!;
  const figure = sectionFigureDefinition(lessonId, title)!;
  expect(sheet.lessonId).toBe(lessonId);
  expect(previous.sections.find(section => section.title === title)?.figureTitle).toBeUndefined();
  expect(sheet.sections.map(({ figureTitle: _, ...section }) => section)).toEqual(previous.sections.map(({ figureTitle: _, ...section }) => section));
  expect(sheet.examples).toEqual(previous.examples);
  expect(sheet.sections.find(section => section.title === title)).toMatchObject({ figureTitle: title, text: expect.arrayContaining([guideSection.paragraphs[0]]) });
  expect(figure.alt).not.toHaveLength(0);
  expect(Boolean(figure.steps?.length || figure.picks?.length || figure.param)).toBe(true);
});
