import { expect, it } from "vitest";
import { gardenAreaTitle, gardenAt } from "../src/learning/gardenArea";
import { gardenAreaFigure } from "../src/learning/sectionFigures/gardenAreaFigure";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it("uses the same fence constraint for every plan and plotted point", () => {
  for (let x = 0; x <= 12; x += 0.5) {
    const { width, area, slope } = gardenAt(x);
    expect(width + 2 * x).toBe(24);
    expect(area).toBe(72 - 2 * (x - 6) ** 2);
    expect(Math.sign(slope)).toBe(Math.sign(6 - x));
    const plan = gardenAreaFigure.draw(x, 0);
    const graph = gardenAreaFigure.draw(x, 1);
    expect(plan.readout).toEqual(graph.readout);
    const bounds = plan.els.find((el) => el.k === "poly");
    if (x === 0 || x === 12) expect(bounds).toBeUndefined();
    else expect(bounds).toMatchObject({ ps: [[-width / 2, 0], [width / 2, 0], [width / 2, x], [-width / 2, x]] });
    expect(graph.els).toContainEqual(expect.objectContaining({ k: "pt", p: [x, area / 12], tone: "b" }));
  }
});

it("puts the distinct physical boundary cases beside the maximum in the cheat sheet", () => {
  expect(studyCheatSheet("detail-476")?.sections).toContainEqual(expect.objectContaining({
    figureTitle: gardenAreaTitle,
    table: expect.objectContaining({ rows: [
      ["0", "24", "0", "24"], ["4", "16", "64", "8"], ["6", "12", "72", "0"],
      ["8", "8", "64", "-8"], ["12", "0", "0", "-24"],
    ] }),
  }));
});
