import { expect, it } from "vitest";
import { childOutcomes, combinedChildChance, xLinkedExampleTitle, xLinkedTitle } from "../src/learning/xLinkedPedigree";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";

it("pins all 2019 science questions to their physical page and verified key", () => {
  const keyByPage = ["CB", "DEE", "DA", "CEDB", "DBAB", "BEC", "DE"];
  const rows = osymRows.filter(({ y, e, test }) => y === 2019 && e === "TYT" && test === "Fen Bilimleri");
  expect(rows.map(({ q }) => q)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  expect(rows.map(({ a, physicalPage }) => [a, physicalPage])).toEqual(
    keyByPage.flatMap((key, i) => [...key].map((answer) => [answer, 35 + i])),
  );
  expect(rows[18]).toMatchObject({ q: 19, topic: "detail-30", a: "D" });
});

it("weights both possible maternal genotypes and preserves the table in the study sheet", () => {
  expect(childOutcomes(true)).toEqual([
    { genotype: "XᴬXᵃ", affected: false }, { genotype: "XᴬY", affected: false },
    { genotype: "XᵃXᵃ", affected: true }, { genotype: "XᵃY", affected: true },
  ]);
  expect(childOutcomes(false).every(({ affected }) => !affected)).toBe(true);
  expect(combinedChildChance).toBe(1 / 4);
  const sheet = studyCheatSheet("detail-30");
  expect(sheet?.sections.find(({ title }) => title === xLinkedTitle)?.table?.rows).toEqual([["XᴬXᵃ", "1/2", "1/2"], ["XᴬXᴬ", "1/2", "0"]]);
  expect(sheet?.examples.find(({ title }) => title === xLinkedExampleTitle)?.stepFigures).toContain(xLinkedTitle);
});
