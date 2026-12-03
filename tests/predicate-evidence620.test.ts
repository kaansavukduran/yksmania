import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { fullPredicateExampleTitle, fullPredicateFigure, fullPredicateTitle } from "../src/learning/sentencePredicateEvidence";

it("keeps the same predicate when an explicit subject is added", () => {
  const first = fullPredicateFigure.draw(0, 0);
  const second = fullPredicateFigure.draw(0, 1);
  expect(first.readout?.slice(0, 2)).toEqual([
    "Koridorun bir ucundan öbür ucuna yayılan ince bir yankıydı.",
    "Yazılan ögelerin sırası Yüklem.",
  ]);
  expect(second.readout?.slice(0, 2)).toEqual([
    "Bu, koridorun bir ucundan öbür ucuna yayılan ince bir yankıydı.",
    "Yazılan ögelerin sırası Özne → yüklem.",
  ]);
  expect(second.els).toEqual(expect.arrayContaining(first.els));
});

it("adds a worked example to the same study topic and its separate sheet", () => {
  const guide = studyGuide("cumlenin-ogeleri")!;
  const sheet = studyCheatSheet("detail-261")!;
  expect(guide.sections.some(({ title }) => title === "Merkez önce: tam yüklemi bul")).toBe(true);
  expect(guide.examples.find(({ title }) => title === fullPredicateExampleTitle)?.steps.map(({ figureTitle }) => figureTitle))
    .toEqual([fullPredicateTitle, fullPredicateTitle]);
  expect(sheet.examples?.find(({ title }) => title === fullPredicateExampleTitle)?.stepFigures)
    .toEqual([fullPredicateTitle, fullPredicateTitle]);
});
