import { describe, expect, it } from "vitest";
import { comparisonMass, gravityEnvironments, massBalanceSupplement, weightInNewtons } from "../src/learning/mebiMassWeight";

describe("mass and weight reference figures", () => {
  it("holds the reference mass constant and recalculates weight with local gravity", () => {
    expect(comparisonMass).toBe(2);
    expect(gravityEnvironments.map(({ acceleration }) => weightInNewtons(comparisonMass, acceleration))).toEqual([19.6, 3.2]);
    expect(weightInNewtons(2, 0)).toBe(0);
  });

  it("uses four exact SI mass conversion rows", () => {
    expect(massBalanceSupplement.table.rows.map(([,symbol, amount]) => [symbol, Number(amount.replace(" kg", "").replace(".", "").replace(",", "."))]))
      .toEqual([["t", 1e3], ["kg", 1], ["g", 1e-3], ["mg", 1e-6]]);
  });
});
