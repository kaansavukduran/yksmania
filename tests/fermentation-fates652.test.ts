import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { lactateFatesTitle } from "../src/learning/fermentationFatesEvidence";
import { lactateFatesFigure } from "../src/learning/sectionFigures/lactateFatesEvidenceFigure";

it("keeps the two fates for lactate distinct and conserves the carbon in the glucose path", () => {
  const oxidation = lactateFatesFigure.draw(0, 1);
  const carbohydrate = lactateFatesFigure.draw(0, 2);
  expect(oxidation.readout?.join(" ")).toContain("oksijenli solunum");
  const labels = carbohydrate.els.filter((element) => element.k === "text").map((element) => element.s);
  expect(labels).toEqual(expect.arrayContaining(["2 laktat (6 C)", "2 piruvat (6 C)", "1 glikoz (6 C)", "Enerji harcanır"]));
});

it("uses the same pathway figures and the comparison table in the lesson and the sheet", () => {
  for (const content of [studyGuide("ayt-fermantasyon"), studyCheatSheet("detail-340")]) {
    for (const title of ["NAD⁺ neden yeniden kazanılır?", "Etanol yolunda karbonun ayrılması", "Laktat yolunda karbon içeride kalır", lactateFatesTitle]) {
      expect(content?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
    }
    const comparison = content?.sections.find(({ title }) => title === "İki yolu aynı ölçütle karşılaştır");
    expect(comparison?.table?.rows).toContainEqual(["CO₂", "2 mol", "0 mol"]);
    expect(comparison?.table?.rows).toContainEqual(["NADH’den elektron alan madde", "Asetaldehit", "Piruvat"]);
    expect(comparison?.table?.layout).toBe("table");
  }
});
