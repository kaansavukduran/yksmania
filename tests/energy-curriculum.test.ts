import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it.each([
  { topic: "detail-334", first: "Fotosentezde açığa çıkan oksijenin kaynağını bul", extra: "İki heksoz eşdeğerini ölçekle" },
  { topic: "detail-335", first: "Fotosentezin iki evresini ürünlerinden tanı", extra: "Bir net triozun bütçesi" },
  { topic: "detail-338", first: "Glikozdan oksijene giden yolu bölmelerde izle", extra: "Üç glikozun glikoliz defteri" },
  { topic: "detail-340", first: "Ekmek kabarırken yoğurt neden ekşir?", extra: "Brüt ile net ATP" },
])("places the illustrated core example before retained supplementary calculations in $topic", ({ topic, first, extra }) => {
  const sheet = studyCheatSheet(topic)!;
  const [example] = sheet.examples;
  expect(example.title).toBe(first);
  expect(example.scopeNote).toBeUndefined();
  const figureTitle = example.stepFigures?.[0];
  expect(figureTitle).toBeTruthy();
  expect(sectionFigures[sheet.lessonId!][figureTitle!]).toBeDefined();
  const supplemental = sheet.examples.find(({ title }) => title === extra);
  expect(supplemental?.scopeNote).toMatch(/^Ek pratik\. 2026 TTKB/);
  expect(supplemental?.steps).toHaveLength(3);
});
