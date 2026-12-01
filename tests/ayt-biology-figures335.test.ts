import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

const lightTitle = "Işık artışı ve doygunluk platosu";
const nephronTitle = "Atılan miktar için üç işlem bilançosu";

it("keeps kidney flow, the balance and the accessible explanation consistent across the entire slider", () => {
  const figure = sectionFigures["nefron-isleyisi"][nephronTitle];
  for (let reabsorbed = 0; reabsorbed <= 100; reabsorbed += 5) {
    const frame = figure.draw(reabsorbed, 0);
    const returning = frame.els.filter((element) => element.k === "vec" && element.tone === "c" && element.a[1] > element.b[1]);
    expect(returning.length > 0).toBe(reabsorbed > 0);
    expect(frame.readout).toContain(`Atılan = süzülen − geri emilen + salgılanan = 100 − ${reabsorbed} + 10 = ${110 - reabsorbed} birim.`);
    expect(frame.readout).toContain(`Süzülen miktarın ${reabsorbed} birimi kana döner. Bu örnekte kandan tübüle 10 birim daha eklenir.`);
  }
});

it("shows increasing light response approaching two saturation levels without a false threshold", () => {
  const figure = sectionFigures["fotosentez-hiz-faktorleri"][lightTitle];
  const markers = (value: number) => figure.draw(value, 0).els.flatMap((element) => element.k === "ball" ? [element.c[1]] : []);
  const [highAtFour, lowAtFour] = markers(4);
  const [highAtEight, lowAtEight] = markers(8);
  expect(lowAtEight).toBeGreaterThan(lowAtFour);
  expect(highAtEight).toBeGreaterThan(highAtFour);
  expect(highAtEight).toBeGreaterThan(lowAtEight);
  expect(lowAtEight - lowAtFour).toBeLessThan(lowAtFour - markers(0)[1]);
  expect(figure.draw(8, 0).readout?.[1]).toContain("artışın nasıl yavaşladığını");
});

it.each([
  ["fotosentez-hiz-faktorleri", "detail-336", lightTitle],
  ["nefron-isleyisi", "detail-320", nephronTitle],
])("links the same figure from the normal lesson and the separate cheat sheet for %s", (lessonId, topicId, title) => {
  expect(studyGuide(lessonId)?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
  expect(studyCheatSheet(topicId)?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
  expect(sectionFigures[lessonId][title]).toBeDefined();
});
