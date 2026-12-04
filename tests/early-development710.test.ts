import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { earlyDevelopmentStages, earlyDevelopmentTitle, fetalUltrasoundTitle } from "../src/learning/earlyDevelopmentTimeline";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("keeps the cleavage envelope and moves implantation from the tube to the endometrium", () => {
  const figure = sectionFigures["ureme-embriyonik-gelisim"][earlyDevelopmentTitle];
  expect(earlyDevelopmentStages.slice(0, 5).map(stage => stage.location)).toEqual([
    "Yumurta kanalı", "Yumurta kanalı", "Rahme geçiş", "Rahim boşluğu", "Endometriyum",
  ]);
  for (let stage = 0; stage < 3; stage++) {
    expect(figure.draw(0, stage).els.filter(element => element.k === "circle" && element.r === 60)).toHaveLength(1);
  }
  for (const [index, stage] of earlyDevelopmentStages.entries()) {
    const drawn = figure.draw(0, index);
    expect(drawn.readout).toEqual([stage.detail]);
    expect(drawn.els.some(element => element.k === "text" && element.s === stage.location)).toBe(true);
  }
  expect(figure.draw(0, 4).els.some(element => element.k === "text" && element.s === "Sıvı boşluğu")).toBe(true);
});

it("links the chronology, existing cleavage and anonymized observation in both readers", () => {
  for (const reader of [studyGuide("ureme-embriyonik-gelisim"), studyCheatSheet("detail-325")]) {
    expect(reader?.sections.find(section => section.title === earlyDevelopmentTitle)?.table?.rows).toHaveLength(7);
    expect(reader?.sections.find(section => section.title === fetalUltrasoundTitle)?.figureTitle).toBe(fetalUltrasoundTitle);
    for (const title of ["Segmentasyon: daha çok hücre, başlangıçta daha büyük olmayan bütün", "Moruladan iç boşluğu olan blastosiste"]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
  const ultrasound = sectionImageFigures.get("ureme-embriyonik-gelisim")?.get(fetalUltrasoundTitle);
  expect(ultrasound?.figure).toMatchObject({ kind: "image", width: 409, height: 407 });
  expect(ultrasound?.credit).toContain("Rizome");
  expect(ultrasound?.licence?.label).toBe("CC BY-SA 3.0");
});
