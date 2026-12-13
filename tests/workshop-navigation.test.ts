import { resolveGuideStep } from "../src/learning/guides/position";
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

// Geometry saved page numbers before the new workshops (0.1115.14).
// Only the worked examples and recall tabs may move past the additions.
const previousPages: [string, number, number][] = [
  ["noktanin-analitigi", 21, 21],
  ["tyt-geo-temel-acilar-031", 9, 7],
  ["tyt-geo-ucgende-acilar-031", 14, 11],
  ["tyt-geo-ucgen-esitsizligi-031", 13, 9],
  ["tyt-geo-dik-ucgen-031", 31, 28],
  ["tyt-geo-eslik-benzerlik-031", 32, 27],
  ["tyt-geo-ucgen-merkezleri-031", 13, 7],
  ["tyt-geo-cokgenler-032", 13, 8],
  ["tyt-geo-dortgen-hiyerarsi-032", 15, 8],
  ["tyt-geo-yamuk-deltoid-032", 12, 7],
  ["tyt-geo-paralelkenar-ozel-dortgenler-032", 14, 9],
  ["tyt-geo-piramitler-032", 10, 7],
  ["tyt-geo-acilar-kaynak-pekitirme-032", 13, 7],
  ["tyt-geo-cember-aci-040", 18, 11],
  ["tyt-geo-daire-040", 14, 8],
  ["tyt-geo-silindir-koni-kure-040", 17, 11],
  ["tyt-geo-trigonometrik-oranlar-040", 12, 7],
  ["alan-donusumleri", 10, 10],
];
it.each(previousPages)("keeps the old geometry pages before workshops in %s", (id, oldCount, oldSheetCount) => {
  const guide = studyGuide(id)!;
  const sheet = studyCheatSheet(lessonTopic[id])!;
  const titles = workshopTitles[id];
  expect(titles.length).toBeGreaterThan(0);
  expect(guide.sections.slice(oldCount).map(section => section.title)).toEqual(titles);
  expect(sheet.sections.slice(oldSheetCount).map(section => section.title)).toEqual(titles);
  const count = guide.sections.length;
  expect(resolveGuideStep(id, oldCount - 1, oldCount, count)).toBe(oldCount - 1);
  expect(resolveGuideStep(id, oldCount, oldCount, count)).toBe(count);
  expect(resolveGuideStep(id, oldCount + 1, oldCount, count)).toBe(count + 1);
});

it.each([
  ["kumeler", 16],
  ["fizik-bilimine-giris", 29],
  ["madde-ozkutle", 51],
  ["newton", 22],
] as const)("appends the lab after the previous reading position in %s", (id, previousCount) => {
  const guide = studyGuide(id)!;
  const count = guide.sections.length;
  expect(guide.sections.slice(previousCount).map(section => section.title)).toEqual(workshopTitles[id]);
  for (let page = 0; page < previousCount; page++) {
    expect(resolveGuideStep(id, page, previousCount, count)).toBe(page);
  }
  expect(resolveGuideStep(id, previousCount, previousCount, count)).toBe(count);
  expect(resolveGuideStep(id, previousCount + 1, previousCount, count)).toBe(count + 1);
});
