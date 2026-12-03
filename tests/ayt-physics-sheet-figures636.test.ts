import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigureDefinition } from "../src/learning/sectionFigures/registry";
import { aytPhysicsStudySheetFigures } from "../src/learning/aytPhysicsStudySheetFigures";

it.each(aytPhysicsStudySheetFigures)("pairs the same lesson and study-sheet figure on %s", (topic, lesson, title) => {
  const guideSection = studyGuide(lesson)!.sections.find(section => section.title === title)!;
  const sheet = studyCheatSheet(topic)!;
  const figure = sectionFigureDefinition(lesson, title)!;
  expect(sheet.lessonId).toBe(lesson);
  expect(sheet.sections.find(section => section.title === title)).toMatchObject({
    figureTitle: title, text: expect.arrayContaining([guideSection.paragraphs[0]]),
  });
  expect(Boolean(figure.param || figure.steps?.length || figure.picks?.length)).toBe(true);
});

it("separates wave propagation from instantaneous electromagnetic energy flow", () => {
  const lesson = "elektromanyetik-dalgalar";
  const wave = sectionFigureDefinition(lesson, "E, B ve ilerleme doğrultusunu kur")!;
  const energy = sectionFigureDefinition(lesson, "Alan karesinden akışı yorumla")!;
  for (const phase of [90, 270]) {
    expect(wave.draw(phase, 0).readout?.[1]).toBe("x = 0’da anlık enerji akısı sıfır. Dalga +x yönünde yayılmayı sürdürür.");
    expect(energy.draw(phase, 0).readout?.[0]).toContain("normalize enerji akısı = 0");
    expect(energy.draw(phase, 0).readout?.[1]).toContain("sıfır vektörüdür");
  }
  for (const phase of [0, 180]) {
    expect(wave.draw(phase, 0).readout?.[1]).toContain("akısı +x yönündedir");
    expect(energy.draw(phase, 0).readout?.[0]).toContain("normalize enerji akısı = 1");
    expect(energy.draw(phase, 0).readout?.[1]).toContain("+x yönündedir");
  }
});
