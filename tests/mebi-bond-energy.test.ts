import { expect, it } from "vitest";
import { bondEnergySupplement, energyProcesses } from "../src/learning/mebiBondEnergy";
import { mebiBondEnergyFigure } from "../src/learning/sectionFigures/mebiBondEnergyFigure";

it("keeps the molecular identity test separate from the rounded standard process energies", () => {
  expect(energyProcesses.map(({ energy }) => energy)).toEqual([
    Math.round(-241.826 - (-285.830)),
    Math.round(2 * 217.998),
  ]);
  expect(bondEnergySupplement.table.rows).toEqual([
    ["H₂O(sıvı) → H₂O(gaz)", "44 kJ/mol", "Korunur"],
    ["H₂(gaz) → 2 H(gaz)", "436 kJ/mol", "Değişir"],
  ]);
  const water = mebiBondEnergyFigure.draw(0, 0);
  const hydrogen = mebiBondEnergyFigure.draw(0, 1);
  expect(water.els.filter((element) => element.k === "ball" && "label" in element && element.label === "O")).toHaveLength(4);
  expect(hydrogen.els.filter((element) => element.k === "ball" && "label" in element && element.label === "H")).toHaveLength(4);
});
