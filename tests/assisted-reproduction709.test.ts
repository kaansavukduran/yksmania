import { expect, it } from "vitest";
import { assistedReproductionLessonTitle, assistedReproductionStages, assistedReproductionTitle, hivCareTitle } from "../src/learning/assistedReproduction";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("shows where the two IVF paths differ, and where transfer takes place", () => {
  const figure = sectionFigures["ureme-kadin-organlar"][assistedReproductionLessonTitle];
  expect(sectionFigures["ureme-embriyonik-gelisim"][assistedReproductionTitle]).toBe(figure);
  expect(figure.steps).toEqual(assistedReproductionStages.map(stage => stage.name));
  const labels = (step: number) => figure.draw(0, step).els.flatMap(element => element.k === "text" && element.s.trim() ? [element.s] : []);
  expect(labels(1)).toEqual(["Klasik IVF", "ICSI", "Aynı kapta karşılaşma", "Tek sperm oosite verilir"]);
  expect(labels(3)).toEqual(["Rahme aktarım", "Dondurma", "Yerleşme sonra olabilir", "Sonraki kullanım için"]);
});

it("links the diagram, selectable comparison, solved example and health figure to the readers", () => {
  const lesson = studyGuide("ureme-kadin-organlar");
  const sheet = studyCheatSheet("detail-322");
  for (const reader of [lesson, sheet]) {
    const section = reader?.sections.find(section => section.figureTitle === assistedReproductionLessonTitle);
    expect(section?.table?.headers).toEqual(["Basamak", "Doğal döllenme", "Klasik IVF", "ICSI kullanılan IVF"]);
    expect(reader?.sections.find(section => section.title === "Doku sağlığı, enfeksiyon ve koruyucu ortam")?.figureTitle).toBe(hivCareTitle);
  }
  const title = "Laboratuvar basamağı rahmi gereksiz kılar mı?";
  expect(lesson?.examples.find(example => example.title === title)?.steps[1].figureTitle).toBe(assistedReproductionLessonTitle);
  expect(sheet?.examples.find(example => example.title === title)?.stepFigures?.[1]).toBe(assistedReproductionLessonTitle);
  for (const reader of [studyGuide("ureme-embriyonik-gelisim"), studyCheatSheet("detail-325")]) {
    expect(reader?.sections.find(section => section.figureTitle === assistedReproductionTitle)?.table?.rowHeaders).toBe(true);
  }
});
