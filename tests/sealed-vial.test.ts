import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import SealedVialFigure from "../src/learning/SealedVialFigure";
import { sealedVialExample, sealedVialSupplement, vialItems, vialSnapshot, vialStructures, type Stage } from "../src/learning/sealedVial";

describe("kapalı kaptaki hidrojen peroksidin tanecik hesabı", () => {
  it("derives the inventory and invariant mass from the atoms in all three molecular snapshots", () => {
    for (const s of [0, 1, 2] as Stage[]) {
      const { speciesCount, counts, mass } = vialSnapshot(s);
      expect(speciesCount).toEqual({ peroxide: 4 - 2 * s, water: 2 * s, oxygen: s });
      expect(counts).toEqual({ molecule: 4 + s, H: 8, O: 8 });
      expect(mass).toBe(136);
      expect(34 * speciesCount.peroxide + 18 * speciesCount.water + 32 * speciesCount.oxygen).toBe(mass);
      for (const target of ["molecule", "H", "O"] as const) {
        const marks = vialItems(s, target);
        expect(new Set(marks).size).toBe(counts[target]);
        for (const key of marks) {
          const [group, atom] = key.split("-").map(Number);
          const molecule = vialSnapshot(s).molecules[group];
          expect(molecule).toBeDefined();
          if (target !== "molecule") expect(vialStructures[molecule.species].atoms[atom].element).toBe(target);
        }
      }
    }
  });
  it("gives H one bond and O two at each site, and draws a bent water molecule", () => {
    for (const structure of Object.values(vialStructures)) {
      const valences = structure.atoms.map(() => 0);
      for (const [a, b, order] of structure.bonds) {
        expect(a).not.toBe(b);
        valences[a] += order;
        valences[b] += order;
      }
      expect(valences).toEqual(structure.atoms.map(a => a.element === "H" ? 1 : 2));
    }
    const [h1, o, h2] = vialStructures.water.atoms;
    const dx = h1.x - o.x, dy = h1.y - o.y;
    const ex = h2.x - o.x, ey = h2.y - o.y;
    const angle = Math.acos((dx * ex + dy * ey) / (Math.hypot(dx, dy) * Math.hypot(ex, ey))) * 180 / Math.PI;
    expect(angle).toBeGreaterThan(103);
    expect(angle).toBeLessThan(107);
    expect(vialStructures.oxygen.bonds).toEqual([[0, 1, 2]]);
  });
  it("prints every worked stage with its eight oxygen marks and includes the intermediate mass calculation", () => {
    const sheet = renderToStaticMarkup(createElement(SealedVialFigure, { reference: true }));
    const lesson = renderToStaticMarkup(createElement(SealedVialFigure));
    expect(sheet.match(/data-count-mark="O"/g)).toHaveLength(24);
    expect(sheet.match(/<svg /g)).toHaveLength(3);
    expect(sheet.match(/Toplam 136 u/g)).toHaveLength(3);
    expect(sheet).toContain("2 H₂O₂, 2 H₂O ve 1 O₂ molekülü");
    expect(sheet).not.toContain("<button");
    expect(lesson).toContain("Sıradakini işaretle");
    expect(sealedVialSupplement.examples).toEqual([sealedVialExample]);
    expect(sealedVialSupplement.appendSection).toBe(true);
    expect(sealedVialExample.steps[2].explanation).toContain("68 + 36 + 32 = 136 u");
  });
});
