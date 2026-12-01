import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { coolingBalance, coolingSolubilities, solubilityCoolingExampleTitle, solubilityCoolingTitle } from "../src/learning/solubilityCooling";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("conserves salt and distinguishes saturation without solids from crystallization", () => {
  expect(coolingBalance(90)).toEqual({ dissolved: 60, crystals: 0, state: "doymamış" });
  expect(coolingBalance(60)).toEqual({ dissolved: 60, crystals: 0, state: "doymuş ve tabanda katı yok" });
  expect(coolingBalance(20)).toEqual({ dissolved: 20, crystals: 40, state: "doymuş ve tabanda katı var" });
  for (const { saltX } of coolingSolubilities) {
    const { dissolved, crystals } = coolingBalance(saltX);
    expect(dissolved + crystals).toBe(60);
  }
  const figure = sectionFigures["ayt-cozunurluk"][solubilityCoolingTitle];
  expect(figure.draw(20, 0).readout).toEqual([
    "20 °C’de 100 g su için X sınırı 20 g, Y sınırı 18 g.",
    "60 g X’in 20 g’ı çözünmüş, 40 g’ı kristal. Sıvı doymuş ve tabanda katı var.",
  ]);
});

it("shares the curve data and the relevant worked step in the Kopya Kağıdı", () => {
  const sheet = studyCheatSheet("detail-422")!;
  const section = sheet.sections.find(({ title }) => title === solubilityCoolingTitle);
  expect(section?.table?.rows).toEqual([
    ["20", "20", "18", "40"], ["30", "30", "20", "30"], ["40", "45", "22", "15"],
    ["50", "60", "24", "0"], ["60", "90", "26", "0"],
  ]);
  expect(sheet.examples.find(({ title }) => title === solubilityCoolingExampleTitle)?.stepFigures)
    .toEqual([undefined, solubilityCoolingTitle, undefined]);
});
