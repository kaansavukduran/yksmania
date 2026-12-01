import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { hydrationExampleTitle, hydrationTitle } from "../src/learning/hydrationTeaching";
import type { FigureFrame } from "../src/learning/sectionFigures/figureKit";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("draws the oxygen ends closer to Na and the hydrogen ends closer to Cl", () => {
  const figure = sectionFigures["ayt-cozucu-cozunen"][hydrationTitle];
  const sodium = figure.draw(0, 0);
  const chloride = figure.draw(0, 1);
  const radii = (frame: FigureFrame, symbol: string) =>
    frame.els.flatMap((el) => el.k === "text" && el.s === symbol ? [Math.hypot(...el.p)] : []);
  expect(radii(sodium, "O")).toHaveLength(4);
  expect(radii(chloride, "H")).toHaveLength(8);
  expect(Math.max(...radii(sodium, "O"))).toBeLessThan(Math.min(...radii(sodium, "H")));
  expect(Math.max(...radii(chloride, "H"))).toBeLessThan(Math.min(...radii(chloride, "O")));
  expect(figure.steps).toEqual(["Na⁺ çevresi", "Cl⁻ çevresi", "Yan yana"]);
  expect(figure.draw(0, 2).readout).toEqual([
    "Katyon Na⁺: suyun O (δ−) ucu iyona yönelir.",
    "Anyon Cl⁻: suyun H (δ+) uçları iyona yönelir.",
    "δ, su içindeki kısmi yükü gösterir.",
  ]);
});

it("uses the same ion order, roles and worked figure on the sheet", () => {
  const sheet = studyCheatSheet("detail-418")!;
  expect(sheet.sections.find(({ title }) => title === hydrationTitle)?.table?.rows).toEqual([
    ["Na⁺", "O (δ−)", "İyon-dipol"],
    ["Cl⁻", "H (δ+)", "İyon-dipol"],
  ]);
  expect(sheet.examples.find(({ title }) => title === hydrationExampleTitle)?.stepFigures)
    .toEqual([hydrationTitle, undefined, undefined]);
});
