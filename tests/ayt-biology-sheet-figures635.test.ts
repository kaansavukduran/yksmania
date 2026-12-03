import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigureDefinition } from "../src/learning/sectionFigures/registry";
import { aytBiologyStudySheetFigures } from "../src/learning/aytBiologyStudySheetFigures";

it.each(aytBiologyStudySheetFigures)("pairs the same lesson and study-sheet figure on %s", (topic, lesson, title) => {
  const guideSection = studyGuide(lesson)!.sections.find(section => section.title === title)!;
  const sheet = studyCheatSheet(topic)!;
  const figure = sectionFigureDefinition(lesson, title)!;
  expect(sheet.lessonId).toBe(lesson);
  expect(sheet.sections.find(section => section.title === title)).toMatchObject({
    figureTitle: title, text: expect.arrayContaining([guideSection.paragraphs[0]]),
  });
  expect(Boolean(figure.param || figure.steps?.length || figure.picks?.length)).toBe(true);
});

it("starts the PCR log₂ axis at zero with one starting copy", () => {
  const figure = sectionFigureDefinition("ayt-biyoteknoloji", "PCR hedef DNA'yı çoğaltır")!;
  const bars = (cycle: number) => figure.draw(cycle, 0).els.flatMap(element => {
    if (element.k !== "poly" || !element.ps.some(([, y]) => y === -270)) return [];
    const levels = element.ps.map(([, y]) => y);
    return [Math.max(...levels) - Math.min(...levels)];
  });
  expect(bars(0)).toEqual([]);
  expect(figure.draw(0, 0).readout?.[0]).toContain("1 kopya");
  expect(bars(4)).toEqual([18, 36, 54, 72]);
  expect(bars(10).at(-1)).toBe(180);
});
