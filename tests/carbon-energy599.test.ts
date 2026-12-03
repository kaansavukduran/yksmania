import { expect, it } from "vitest";
import { carbonAssimilation, carbonEnergyCases, carbonEnergyTable, carbonEnergyTitle } from "../src/learning/carbonEnergyComparison";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it("keeps carbon and energy inputs separate for both production pathways", () => {
  expect(carbonEnergyCases.map(({ light, chemical, carbon }) => carbonAssimilation(light, chemical, carbon))).toEqual([
    { photo: true, chemo: true },
    { photo: false, chemo: true },
    { photo: true, chemo: false },
    { photo: false, chemo: false },
  ]);
  expect(carbonAssimilation(false, false, true)).toEqual({ photo: false, chemo: false });
  expect(carbonEnergyTable.rows.find(([property]) => property === "Karbon kaynağı")).toEqual(["Karbon kaynağı", "CO₂", "CO₂"]);
  expect(studyCheatSheet("detail-337")?.examples.some(example => example.stepFigures?.includes(carbonEnergyTitle))).toBe(true);
});
