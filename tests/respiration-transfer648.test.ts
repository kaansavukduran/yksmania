import { expect, it } from "vitest";
import { academyAytCellRespiration } from "../src/learning/academyAytCellRespiration";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { respirationTransferTitle } from "../src/learning/respirationTransferEvidence";
import { respirationTransferFigure } from "../src/learning/sectionFigures/respirationTransferEvidenceFigure";

it("distinguishes molecule transport from the transfer of its reducing equivalents", () => {
  const move = respirationTransferFigure.draw(0, 0);
  const shuttle = respirationTransferFigure.draw(0, 1);
  const compare = respirationTransferFigure.draw(0, 2);
  expect(move.els.filter(({ k }) => k === "ball")).toHaveLength(6);
  expect(shuttle.els.some(({ k }) => k === "ball")).toBe(false);
  expect(shuttle.readout).toEqual([
    "Sitozolik NADH iç zarı geçmez. Malat-aspartat mekiğinde elektron eşdeğeri malatla taşınır.",
    "Matriksteki NAD⁺ indirgenir ve iç tarafta NADH oluşur.",
  ]);
  expect(compare.els.filter((shape) => shape.k === "vec").map((arrow) => Boolean(arrow.dash))).toEqual([false, true]);
});

it("shares the corrected explanation across the lesson, sheet and existing story", () => {
  const guide = studyGuide("solunum-oksijenli-bilanco")!;
  const sheet = studyCheatSheet("detail-338")!;
  const section = guide.sections.find(({ title }) => title === respirationTransferTitle)!;
  expect(section.figureTitle).toBe(respirationTransferTitle);
  expect(section.paragraphs[0]).toContain("iç zarından doğrudan geçemez");
  expect(sheet.sections.find(({ title }) => title === respirationTransferTitle)?.figureTitle).toBe(respirationTransferTitle);
  expect(academyAytCellRespiration.find(({ id }) => id === "mitokondrinin-kayip-giris-kati")).toMatchObject({
    relatedActivity: { figureTitle: respirationTransferTitle },
  });
});
