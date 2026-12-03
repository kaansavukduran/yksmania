import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { fertilizationProducts, pollinationToSeedStages, pollinationToSeedTitle } from "../src/learning/pollinationToSeed";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("draws pollination, tube growth, two gametes and distinct fertilization products", () => {
  const diagram = sectionFigures["bitki-tozlasma"][pollinationToSeedTitle];
  const render = (index: number) => diagram.draw(0, index).els;
  expect(diagram.steps).toEqual(pollinationToSeedStages.map(stage => stage.title));
  expect(render(0).filter(item => item.k === "poly" && item.tone === "warn")).toHaveLength(0);
  expect(render(1).flatMap(item => item.k === "poly" && item.tone === "warn" ? [item.ps.length] : [])).toEqual([3]);
  expect(render(2).flatMap(item => item.k === "poly" && item.tone === "warn" ? [item.ps.length] : [])).toEqual([7]);
  expect(render(2).filter(item => item.k === "circle" && item.r === 5)).toHaveLength(2);
  const labels = render(3).flatMap(item => item.k === "text" ? [item.s] : []);
  for (const product of fertilizationProducts) {
    expect(labels).toContain(product.target);
    expect(labels).toContain(product.name);
  }
  expect(labels.filter(label => /^\dn$/.test(label))).toEqual(["2n", "3n"]);
});

it("shares exactly one route model in both related lessons and their cheat sheets", () => {
  expect(sectionFigures["bitki-tozlasma"][pollinationToSeedTitle]).toBe(sectionFigures["bitkilerde-dollenme-cimlenme"][pollinationToSeedTitle]);
  for (const reader of [studyGuide("bitki-tozlasma"), studyGuide("bitkilerde-dollenme-cimlenme"), studyCheatSheet("detail-355"), studyCheatSheet("detail-356")]) {
    expect(reader?.sections.filter(section => section.title === pollinationToSeedTitle).map(section => section.figureTitle)).toEqual([pollinationToSeedTitle]);
  }
});
