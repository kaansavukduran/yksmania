import { expect, it } from "vitest";
import { lessonTopic } from "../src/domain/studyPlan";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionInteractiveTables, sectionInteractiveDiagrams } from "../src/learning/sectionFigures/registry";
import { workshopPages, workshopTitles } from "../src/learning/player/workshops";

it.each(Object.entries(workshopTitles))("opens the same workshops in %s and its study sheet", (id, titles) => {
  const guide = studyGuide(id)!;
  const sheet = studyCheatSheet(lessonTopic[id])!;
  const links = workshopPages(guide);
  expect(links.map(({ title }) => title)).toEqual(titles);
  expect(sheet.lessonId).toBe(id);
  for (const { title, index } of links) {
    expect(guide.sections[index].figureTitle).toBe(title);
    const views = [sectionInteractiveTables[id]?.[title], sectionInteractiveDiagrams[id]?.[title]].filter(Boolean);
    expect(views).toHaveLength(1);
    expect(views[0]).toBeTypeOf("function");
    expect(sheet.sections.filter(section => section.figureTitle === title)).toHaveLength(1);
  }
  const extra = { title: "Ön okuma", paragraphs: ["Başlamadan önce"] };
  const shifted = workshopPages({ ...guide, sections: [extra, ...guide.sections] });
  expect(shifted).toEqual(links.map(({ title, index }) => ({ title, index: index + 1 })));
});
