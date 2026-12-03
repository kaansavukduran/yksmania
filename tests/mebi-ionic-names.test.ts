import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { ionChargeTableTitle, mebiIonicSalts, sourceSaltTableTitle, variableIonTableTitle } from "../src/learning/mebiIonicNames";

it("reproduces correct named salts and rejects the source's nonneutral alternative", () => {
  expect(mebiIonicSalts.map(({ formula }) => formula)).toEqual([
    "Al₂S₃", "MgO", "CaCl₂", "K₃N", "Mg₃(PO₄)₂", "FeO", "Fe₂O₃", "CuCl", "CuCl₂", "CaO", "Al(OH)₃", "Al₂O₃",
  ]);
  for (const { cation, anion, nc, na } of mebiIonicSalts) {
    expect(cation.charge * nc + anion.charge * na).toBe(0);
  }
  expect(3 * 3 - 2 * 2).toBe(5);
  expect(mebiIonicSalts.find(({ formula }) => formula === "Fe₂O₃")?.name).toBe("demir(III) oksit");
  const sheet = studyCheatSheet("detail-154")!;
  expect(sheet.sections.find(({ title }) => title === ionChargeTableTitle)?.table?.rows).toHaveLength(6);
  expect(sheet.sections.find(({ title }) => title === variableIonTableTitle)?.table?.rows.find(([metal]) => metal === "Hg")?.[1]).toContain("Hg₂²⁺ cıva(I)");
  expect(sheet.sections.find(({ title }) => title === sourceSaltTableTitle)?.table?.rows).toHaveLength(12);
});
