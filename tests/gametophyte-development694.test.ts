import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { embryoDevelopment, embryoDevelopmentTitle, pollenDevelopment, pollenDevelopmentTitle } from "../src/learning/gametophyteDevelopment";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

const id = "cicek-yapisi-ureme";

it("halves the chromosome set during meiosis and preserves the four grains during mitosis", () => {
  const figure = sectionFigures[id][pollenDevelopmentTitle];
  expect(pollenDevelopment.map(step => [step.count, step.ploidy])).toEqual([[1, "2n"], [2, "n"], [4, "n"], [4, "n"]]);
  for (const [index, state] of pollenDevelopment.entries()) {
    if (index === 0) continue;
    const grains = figure.draw(0, index).els.filter(el => el.k === "circle" && el.r === 44);
    expect(grains).toHaveLength(state.count);
  }
  expect(figure.draw(0, 3).els.filter(el => el.k === "circle" && el.r === 12)).toHaveLength(4);
});

it("doubles nuclei inside one cell before drawing the typical seven-cell sac", () => {
  expect(embryoDevelopment.map(state => [state.cells, state.nuclei])).toEqual([[1, 1], [4, 4], [1, 1], [1, 2], [1, 4], [1, 8], [7, 8]]);
  const figure = sectionFigures[id][embryoDevelopmentTitle];
  for (const index of [2, 3, 4, 5]) {
    expect(figure.draw(0, index).els.filter(el => el.k === "circle" && el.r === 9)).toHaveLength(embryoDevelopment[index].nuclei);
  }
  const final = figure.draw(0, 6);
  expect(final.els.filter(el => el.k === "circle" && el.r === 6)).toHaveLength(8);
  expect(final.els.filter(el => el.k === "circle" && [21, 22, 37].includes(el.r))).toHaveLength(7);
  for (const reader of [studyGuide(id), studyCheatSheet("detail-354")]) {
    for (const title of [pollenDevelopmentTitle, embryoDevelopmentTitle]) {
      expect(reader?.sections.filter(section => section.title === title).map(section => section.figureTitle)).toEqual([title]);
    }
  }
});
