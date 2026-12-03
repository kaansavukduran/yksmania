import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { paragraphAudienceExampleTitle, paragraphAudienceFigure, paragraphAudienceTitle } from "../src/learning/paragraphAudienceEvidence";

it("changes audience, purpose and evidence while keeping the same subject", () => {
  const states = [0, 1].map(choice => paragraphAudienceFigure.draw(0, 0, choice));
  const texts = states.map(state => state.els.flatMap(element => element.k === "text" ? [element.s] : []));
  expect(texts[0]).toEqual(["Konu", "Kitap takas rafı", "Hedef kitle", "Okul öğrencileri", "Amaç", "Katılıma çağırmak"]);
  expect(texts[1]).toEqual(["Konu", "Kitap takas rafı", "Hedef kitle", "Kütüphane görevlileri", "Amaç", "Rafı hazırlatmak"]);
  expect(states[0].readout?.[1]).toBe("Metindeki kanıt “Okuduğun kitabı getir”.");
  expect(states[1].readout?.[1]).toBe("Metindeki kanıt “Rafı türlere göre etiketleyin”.");
});

it("connects the same comparison, table and example in the guide and separate sheet", () => {
  const guide = studyGuide("paragrafa-giris")!;
  const sheet = studyCheatSheet("detail-269")!;
  expect(guide.sections.find(section => section.title === paragraphAudienceTitle)?.figureTitle)
    .toBe(paragraphAudienceTitle);
  const section = sheet.sections.find(item => item.title === paragraphAudienceTitle);
  expect(section?.table?.rows.map(row => row[1])).toEqual(["Okul öğrencileri", "Kütüphane görevlileri"]);
  expect(sheet.examples.find(item => item.title === paragraphAudienceExampleTitle)?.stepFigures)
    .toEqual([paragraphAudienceTitle, paragraphAudienceTitle]);
});
