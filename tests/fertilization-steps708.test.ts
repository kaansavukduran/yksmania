import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { fertilizationSteps, fertilizationStepsTitle } from "../src/learning/fertilizationSteps";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps the outer coat and oocyte membrane distinct across fertilization steps", () => {
  const figure = sectionFigures["ureme-embriyonik-gelisim"][fertilizationStepsTitle];
  for (const [index, stage] of fertilizationSteps.entries()) {
    const frame = figure.draw(0, index);
    const coat = frame.els.find(element => element.k === "circle" && element.r === 105);
    const membrane = frame.els.find(element => element.k === "circle" && element.r === 91);
    expect(coat).toMatchObject({ tone: index < 2 ? "b" : "warn", dash: index >= 2 });
    expect(membrane).toMatchObject({ tone: "c" });
    const contribution = frame.els.some(element => element.k === "text" && element.s === "n + n → 2n");
    expect(contribution).toBe(index === 3);
    expect(frame.readout).toEqual([stage.detail]);
  }
});

it("keeps the layer order and cortical granule role in both readers", () => {
  for (const reader of [studyGuide("ureme-embriyonik-gelisim"), studyCheatSheet("detail-325")]) {
    const [section] = reader?.sections.filter(section => section.title === fertilizationStepsTitle) ?? [];
    expect(section?.figureTitle).toBe(fertilizationStepsTitle);
    expect(section?.table?.rows.map(row => row[0])).toEqual(["Folikül hücreleri", "Zona pellusida", "Oosit zarı", "Kortikal granüller"]);
    expect(section?.table?.rows[3][1]).toBe("Oosit zarının altında");
  }
});
