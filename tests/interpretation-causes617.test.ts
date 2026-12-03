import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { interpretationCausesExample, interpretationCausesFigure, interpretationCausesTitle } from "../src/learning/interpretationCauses";

it("draws a different causal chain for each of the six curriculum categories", () => {
  expect(interpretationCausesFigure.picks?.map(({ label }) => label)).toEqual([
    "İnsanın yapısı", "Sosyal", "Kültürel", "Coğrafi", "Siyasi", "Dinî metin",
  ]);
  const chains = [0, 1, 2, 3, 4, 5].map(index => interpretationCausesFigure.draw(0, 0, index).readout?.[0]);
  expect(new Set(chains).size).toBe(6);
  expect(chains[3]).toBe("Kış ve dağ → Yol kapanır → Uygulama değişir");
  expect(chains[5]).toBe("Aynı ifade → İlk anlam veya mecaz → Ayrı açıklama");
});

it("keeps the relevant step in the lesson and separate Kopya Kağıdı linked to the same diagram", () => {
  const guide = studyGuide("islam-dusuncesinde-mezhepler")!;
  const sheet = studyCheatSheet("detail-86")!;
  expect(guide.sections.find(({ title }) => title === "Yorum nedenleri birlikte çalışabilir")?.figureTitle)
    .toBe(interpretationCausesTitle);
  expect(guide.examples.find(({ title }) => title === interpretationCausesExample)?.steps[1].figureTitle)
    .toBe(interpretationCausesTitle);
  expect(sheet.examples?.find(({ title }) => title === interpretationCausesExample)?.stepFigures?.[1])
    .toBe(interpretationCausesTitle);
});
