import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { graphiteBonds, graphiteLayersExampleTitle, graphiteLayersTitle, graphiteNeighbors } from "../src/learning/graphiteLayers";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps a carbon's three real bonds in the upper layer as the lower layer moves", () => {
  expect(graphiteBonds).toHaveLength(16);
  expect(graphiteNeighbors).toHaveLength(3);
  expect(graphiteNeighbors).toEqual(expect.arrayContaining([[0, 2], [1, -1], [2, 2]]));
  const figure = sectionFigures["karbon-kimyasina-giris"][graphiteLayersTitle];
  const a = figure.draw(-2, 0);
  const b = figure.draw(2, 0);
  const bonds = (elements: typeof a.els, tone: "a" | "muted") =>
    elements.filter((el) => el.k === "seg" && el.tone === tone);
  expect(bonds(a.els, "a")).toHaveLength(3);
  expect(bonds(a.els, "a")).toEqual(bonds(b.els, "a"));
  expect(bonds(a.els, "muted")).toHaveLength(16);
  expect(bonds(a.els, "muted")).not.toEqual(bonds(b.els, "muted"));
  expect(a.readout?.[0]).toContain("2 birim sola kaydı");
  expect(b.readout?.[0]).toContain("2 birim sağa kaydı");
});

it("exposes the same graphite model on the Kopya Kağıdı and both worked steps", () => {
  const sheet = studyCheatSheet("detail-445")!;
  expect(sheet.sections.find(({ title }) => title === graphiteLayersTitle)?.figureTitle).toBe(graphiteLayersTitle);
  expect(sheet.examples.find(({ title }) => title === graphiteLayersExampleTitle)?.stepFigures)
    .toEqual([graphiteLayersTitle, graphiteLayersTitle]);
});
