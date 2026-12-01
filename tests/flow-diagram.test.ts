import { expect, it } from "vitest";
import { flowDiagramExample, flowDiagramTitle } from "../src/learning/flowDiagramTeaching";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("returns missing forms to checking and sends only the complete branch", () => {
  const figure = sectionFigures["metin-tablo-gorsel-yorumlama"][flowDiagramTitle];
  const sheet = studyCheatSheet("detail-282")!;
  const expected = [
    ["Alan eksik", "Alanları kontrol et → Formu düzelt → Formu doldur → Alanları kontrol et"],
    ["Alanlar tam", "Alanları kontrol et → Başvuruyu gönder"],
  ];
  expect(sheet.sections.find(({ figureTitle }) => figureTitle === flowDiagramTitle)?.table?.rows).toEqual(expected);
  for (const [i, [, route]] of expected.entries()) {
    expect(figure.draw(0, i + 1).readout?.[0]).toBe(route);
  }
  expect(sheet.examples.find(({ title }) => title === flowDiagramExample.title)?.stepFigures?.[0]).toBe(flowDiagramTitle);
});
