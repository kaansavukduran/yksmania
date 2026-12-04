import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { placentalCirculationStages, placentalCirculationTitle, umbilicalVesselsTitle } from "../src/learning/placentalCirculation";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("draws two fetal arteries up toward the placenta and one fetal vein down toward the fetus", () => {
  const figure = sectionFigures["ureme-embriyonik-gelisim"][placentalCirculationTitle];
  expect(figure.steps).toEqual(placentalCirculationStages.map(stage => stage.name));
  const fetal = figure.draw(0, 1);
  const recorded = fetal.els.flatMap(item => item.k === "vec" && item.bold && item.a[0] === item.b[0] ? [[item.a[0], Math.sign(item.b[1] - item.a[1])]] : []);
  expect(recorded).toEqual([[169, 1], [212, 1], [338, -1]]);
  const exchange = figure.draw(0, 2);
  const transfer = exchange.els.flatMap(item => item.k === "vec" && item.dash ? [Math.sign(item.b[1] - item.a[1])] : []);
  expect(transfer).toEqual([-1, 1]);
  expect(exchange.readout).toEqual([placentalCirculationStages[2].detail]);
});

it("makes the two separate blood pathways and cord directions visible in the lesson and cheat sheet", () => {
  for (const reader of [studyGuide("ureme-embriyonik-gelisim"), studyCheatSheet("detail-325")]) {
    expect(reader?.sections.find(section => section.title === placentalCirculationTitle)?.figureTitle).toBe(placentalCirculationTitle);
    const cord = reader?.sections.find(section => section.title === umbilicalVesselsTitle)?.table;
    expect(cord?.rows).toEqual([
      ["Göbek atardamarı", "2", "Fetüsten plasentaya", "Daha az oksijenli"],
      ["Göbek toplardamarı", "1", "Plasentadan fetüse", "Daha çok oksijenli"],
    ]);
  }
});
