import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { naclCellGroups, naclCellTitle, naclCellTotals, naclShareTitle, naclSites } from "../src/learning/mebiNaClCell";
import { naclLatticeFigure } from "../src/learning/sectionFigures/naclLatticeFigure";

it("partitions all 27 sites and computes four formula units in the conventional cell", () => {
  expect(new Set(naclSites.map(({ position }) => position.join(","))).size).toBe(27);
  expect(naclCellGroups.map(({ count, share, ion, contribution }) => [count, share, ion, contribution])).toEqual([
    [1, 1, "Na⁺", 1], [6, 0.5, "Cl⁻", 3], [12, 0.25, "Na⁺", 3], [8, 0.125, "Cl⁻", 1],
  ]);
  expect(naclCellTotals).toEqual({ sodium: 4, chloride: 4 });
  const centerNeighbors = naclSites.filter(({ position }) => position.reduce<number>((total, value) => total + Math.abs(value), 0) === 1);
  expect(centerNeighbors.map(({ ion }) => ion)).toEqual(Array.from({ length: 6 }, () => "Cl⁻"));
  const focus = naclLatticeFigure.draw(0, 1);
  expect(focus.els.filter(({ k }) => k === "ball")).toHaveLength(1);
  expect(focus.els.filter(({ k }) => k === "poly")).toHaveLength(6);
  expect(focus.readout).toEqual(["Merkezdeki Na⁺ için altı Cl⁻ komşu. Dördü yanlarda, ikisi alt ve üstte."]);
  expect(studyCheatSheet("detail-153")?.sections.find(({ figureTitle }) => figureTitle === naclCellTitle)?.table?.rows).toHaveLength(4);
  expect(studyCheatSheet("detail-153")?.examples.some(({ stepFigures }) => stepFigures?.includes(naclShareTitle))).toBe(true);
});
