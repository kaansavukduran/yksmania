import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import {
  lightRecordTitle,
  lightSetupsTitle,
  lightTreatments,
  rootGravityTitle,
  wentRecordTitle,
  wentSetupsTitle,
  wentTreatments,
} from "../src/learning/coleoptileEvidence";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("maps every light and Went setup to one result on both reading surfaces", () => {
  const id = "bitkilerde-hareket";
  const models = sectionFigures[id];
  expect(lightTreatments.map(item => item.bends)).toEqual([true, false, false, true, true, true, false]);
  expect(wentTreatments.map(item => item.bend)).toEqual([0, 0, 0, 0, -1, 1]);
  expect(models[lightSetupsTitle].steps).toEqual(lightTreatments.map(item => item.name));
  expect(models[wentSetupsTitle].steps).toEqual(wentTreatments.map(item => item.name));
  expect(models[rootGravityTitle].steps).toEqual(["Yatay konum", "Bir süre sonra"]);
  expect(models[rootGravityTitle].draw(0, 1).readout?.[0]).toContain("negatif gravitropizma");
  for (const reader of [studyGuide(id), studyCheatSheet("detail-352")]) {
    const sections = reader?.sections ?? [];
    for (const title of [lightSetupsTitle, wentSetupsTitle, rootGravityTitle]) {
      expect(sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
    expect(sections.find(section => section.title === lightRecordTitle)?.table?.rows.map(row => row[1]))
      .toEqual(["Var", "Yok", "Yok", "Var", "Var", "Var", "Yok"]);
    expect(sections.find(section => section.title === wentRecordTitle)?.table?.rows.map(row => [row[1], row[2]]))
      .toEqual([
        ["Gözlenmedi", "Yok"], ["Gözlenmedi", "Yok"], ["Bu aşamada ölçülmez", "Bu aşamada ölçülmez"],
        ["Var", "Yok"], ["Var", "Sağa"], ["Var", "Sola"],
      ]);
  }
});
