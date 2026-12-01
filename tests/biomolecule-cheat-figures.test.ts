import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { enzymeEnergyFigureTitle } from "../src/learning/enzymeEnergyExample";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it.each([
  { topic: "detail-7", section: "Peptit bağını doğru say", exercise: "Dokuz amino asidi bir ve üç zincirde karşılaştır", solution: "Peptit bağını doğru say" },
  { topic: "detail-8", section: "Enerji grafiğinde başlangıç, tepe ve ürünü ayrı oku", exercise: "Enerji düzeylerini engel verisinden kur", solution: enzymeEnergyFigureTitle },
  { topic: "detail-9", section: "İki çözünürlük grubunu ayrı tut", exercise: "İki özellikten anonim vitaminleri tanı", solution: "İki çözünürlük grubunu ayrı tut" },
  { topic: "detail-10", section: "Üç parçayı birleştir: baz, şeker, fosfat", exercise: "A bazını koru, bütünü yeniden adlandır", solution: "Bazları iki farklı ölçütle sınıflandır" },
])("keeps a teaching diagram and a solution diagram in the $topic cheat sheet", ({ topic, section, exercise, solution }) => {
  const sheet = studyCheatSheet(topic)!;
  expect(sheet.sections.find(({ title }) => title === section)?.figureTitle).toBe(section);
  expect(sheet.examples.find(({ title }) => title === exercise)?.stepFigures).toContain(solution);
  expect(sectionFigures[sheet.lessonId!][section]).toBeDefined();
  expect(sectionFigures[sheet.lessonId!][solution]).toBeDefined();
});

it("draws the same numeric levels for the enzyme solution and both reaction axes", () => {
  const figure = sectionFigures.enzimler[enzymeEnergyFigureTitle];
  const levels = (step: number) => figure.draw(0, step).els.filter((element) => element.k === "text").map((label) => label.s);
  expect(levels(0)).toEqual(expect.arrayContaining(["20", "45", "100"]));
  expect(levels(0)).not.toContain("55");
  expect(levels(1)).toEqual(expect.arrayContaining(["20", "45", "55", "100"]));
  expect(figure.draw(0, 1).readout).toContain("Enzimli yol: tepe 55, ileri engel 35, geri engel 10 kJ/mol.");
});
