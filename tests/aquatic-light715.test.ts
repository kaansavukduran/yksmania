import { expect, it } from "vitest";
import { aquaticLightSteps, aquaticLightTitle } from "../src/learning/aquaticLightEvidence";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("uses the same light scale for the depth comparison and the clarity comparison", () => {
  expect(aquaticLightSteps[0].rows.map(sample => sample.percent)).toEqual([100, 50, 25]);
  expect(aquaticLightSteps[1].rows.map(sample => sample.percent)).toEqual([25, 6.25]);
  const figure = sectionFigures["ekoloji-komunite"][aquaticLightTitle];
  for (const [index, state] of aquaticLightSteps.entries()) {
    const frame = figure.draw(0, index);
    const values = frame.els.flatMap(item => item.k === "text" ? [item.s] : []);
    const bars = frame.els.flatMap(item => item.k === "poly" && item.fill
      ? [Math.max(...item.ps.map(([x]) => x)) - Math.min(...item.ps.map(([x]) => x))]
      : []);
    for (const [index, sample] of state.rows.entries()) {
      expect(values).toEqual(expect.arrayContaining([sample.caption, sample.label]));
      expect(bars[index]).toBeCloseTo(468 * sample.percent / 100);
    }
    expect(frame.readout).toEqual([state.explanation]);
  }
});

it("adds a selectable model table to the lesson and cheat sheet without removing prior material", () => {
  for (const reader of [studyGuide("ekoloji-komunite"), studyCheatSheet("detail-326")]) {
    const model = reader?.sections.find(section => section.title === aquaticLightTitle);
    expect(model?.table?.rows).toEqual([
      ["Yüzey · 0 m", "%100"], ["Berrak su · 5 m", "%50"], ["Berrak su · 10 m", "%25"], ["Bulanık su · 10 m", "%6,25"],
    ]);
    expect(reader?.sections.some(section => section.title === "Rekabet dışlanması koşullarıyla geçerlidir")).toBe(true);
  }
});
