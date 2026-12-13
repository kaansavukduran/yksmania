import { morphemeSupplement } from "../src/learning/morphemeStrip";
import { questionRoleSupplement } from "../src/learning/questionRole";
import { fableSupplement } from "../src/learning/fableLinks";
import { commaSupplement } from "../src/learning/commaRail";
import { kiteSupplement } from "../src/learning/kiteVoice";
import { gardenSupplement } from "../src/learning/gardenScope";
import { headlineSupplement } from "../src/learning/headlineFrame";
import { expect, it } from "vitest";
import { builtInCheatSheets, studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sensePairsSupplement } from "../src/learning/sensePairs";
import { wordContextSupplement } from "../src/learning/wordContext";
import { spellingPaletteSupplement } from "../src/learning/spellingPalette";
import { verbDialSupplement } from "../src/learning/verbDial";
import { nounPhraseSupplement, adjectivePhraseSupplement } from "../src/learning/phraseWorkshop";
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
  if (topicId === "detail-254" || topicId === "detail-255") {
    expectedSections.push({ title: questionRoleSupplement.title, text: [questionRoleSupplement.summary] });
    expect(sheet.sections.at(-1)?.figureTitle).toBe(questionRoleSupplement.figureTitle);
  }
  if (topicId === "detail-251") {
    expectedSections.push({ title: morphemeSupplement.title, text: [morphemeSupplement.summary] });
    expect(sheet.sections.at(-1)?.figureTitle).toBe(morphemeSupplement.figureTitle);
  }
  if (topicId === "detail-256") {
    expectedSections.push({ title: fableSupplement.title, text: [fableSupplement.summary] });
    expect(sheet.sections.at(-1)?.figureTitle).toBe(fableSupplement.figureTitle);
  }
  if (topicId === "detail-257") {
    expectedSections.push({ title: verbDialSupplement.title, text: [verbDialSupplement.summary] });
    expect(sheet.sections.at(-1)?.figureTitle).toBe(verbDialSupplement.figureTitle);
  }
  if (topicId === "detail-258") {
    expectedSections.push({ title: kiteSupplement.title, text: [kiteSupplement.summary] });
    expect(sheet.sections.at(-1)?.figureTitle).toBe(kiteSupplement.figureTitle);
  }
  if (topicId === "detail-265") {
    expectedSections.push({ title: gardenSupplement.title, text: [gardenSupplement.summary] });
    expect(sheet.sections.at(-1)?.figureTitle).toBe(gardenSupplement.figureTitle);
  }
  if (topicId === "detail-264") {
    expectedSections.push({ title: commaSupplement.title, text: [commaSupplement.summary] });
    expect(sheet.sections.at(-1)?.figureTitle).toBe(commaSupplement.figureTitle);
  }
  if (topicId === "detail-266") {
    expectedSections.push({ title: wordContextSupplement.title, text: [wordContextSupplement.summary] });
    expectedSections.push({ title: sensePairsSupplement.title, text: [sensePairsSupplement.summary] });
    expect(sheet.sections.at(-2)?.figureTitle).toBe(wordContextSupplement.figureTitle);
    expect(sheet.sections.at(-1)?.figureTitle).toBe(sensePairsSupplement.figureTitle);
  }
  if (topicId === "detail-252" || topicId === "detail-253") {
    const workshop = topicId === "detail-252" ? nounPhraseSupplement : adjectivePhraseSupplement;
    expectedSections.push({ title: workshop.title, text: [workshop.summary] });
    expect(sheet.sections.at(-1)?.figureTitle).toBe(workshop.figureTitle);
  }
  if (topicId === "detail-263") {
    expectedSections.push({ title: spellingPaletteSupplement.title, text: [spellingPaletteSupplement.summary] });
    expect(sheet.sections.at(-1)?.figureTitle).toBe(spellingPaletteSupplement.figureTitle);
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
