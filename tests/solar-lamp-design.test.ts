import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { solarLampDesign, solarLampExampleTitle, solarLampTitle } from "../src/learning/solarLampDesign";

it("compares panel capacity in watts and consumption over half an hour in Wh", () => {
  expect(solarLampDesign(0, 1)).toEqual({ panelWatts: 0, runs: false, energyWh: 0 });
  expect(solarLampDesign(50, 1)).toEqual({ panelWatts: 2, runs: true, energyWh: 0.5 });
  expect(solarLampDesign(50, 3)).toEqual({ panelWatts: 2, runs: false, energyWh: 0 });
  expect(solarLampDesign(75, 3)).toEqual({ panelWatts: 3, runs: true, energyWh: 1.5 });
  const figure = sectionFigures["modern-fizik-teknoloji"][solarLampTitle];
  expect(figure.draw(50, 0).readout?.join(" ")).toContain("30 dakikada 0,5 Wh");
  expect(figure.draw(50, 1).readout?.join(" ")).toContain("Güç yetmediği için LED kapalı");
});

it("shares power thresholds and the final illustration with the separate sheet", () => {
  const sheet = studyCheatSheet("detail-403")!;
  expect(sheet.sections.find(({ title }) => title === solarLampTitle)?.table?.rows)
    .toEqual([["0", "0", "Kapalı", "Kapalı"], ["25", "1", "Çalışır", "Kapalı"], ["50", "2", "Çalışır", "Kapalı"], ["75", "3", "Çalışır", "Çalışır"], ["100", "4", "Çalışır", "Çalışır"]]);
  expect(sheet.examples.find(({ title }) => title === solarLampExampleTitle)?.stepFigures)
    .toEqual([undefined, undefined, solarLampTitle]);
});
