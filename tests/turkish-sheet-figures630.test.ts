import { morphemeSupplement } from "../src/learning/morphemeStrip";
import { headlineSupplement } from "../src/learning/headlineFrame";
import { expect, it } from "vitest";
import { builtInCheatSheets, studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sensePairsSupplement } from "../src/learning/sensePairs";
import { wordContextSupplement } from "../src/learning/wordContext";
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
  const expectedSections = previous.sections.map(({ figureTitle: _, ...section }) => section);
  if (topicId === "detail-251") {
    expectedSections.push({ title: morphemeSupplement.title, text: [morphemeSupplement.summary] });
    expect(sheet.sections.at(-1)?.figureTitle).toBe(morphemeSupplement.figureTitle);
  }
  if (topicId === "detail-266") {
    expectedSections.push({ title: wordContextSupplement.title, text: [wordContextSupplement.summary] });
    expectedSections.push({ title: sensePairsSupplement.title, text: [sensePairsSupplement.summary] });
    expect(sheet.sections.at(-2)?.figureTitle).toBe(wordContextSupplement.figureTitle);
    expect(sheet.sections.at(-1)?.figureTitle).toBe(sensePairsSupplement.figureTitle);
  }
  if (topicId === "detail-281") {
    expectedSections.push({ title: headlineSupplement.title, text: [headlineSupplement.summary] });
    expect(sheet.sections.at(-1)?.figureTitle).toBe(headlineSupplement.figureTitle);
  }
  expect(sheet.sections.map(({ figureTitle: _, ...section }) => section)).toEqual(expectedSections);
  expect(sheet.examples).toEqual(previous.examples);
  expect(sheet.sections.find(section => section.title === title)).toMatchObject({ figureTitle: title, text: expect.arrayContaining([guideSection.paragraphs[0]]) });
  expect(figure.alt).not.toHaveLength(0);
  expect(Boolean(figure.steps?.length || figure.picks?.length || figure.param)).toBe(true);
});
