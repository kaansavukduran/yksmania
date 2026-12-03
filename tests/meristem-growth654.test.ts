import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { plantSystemsTitle, primaryTissuesTitle } from "../src/learning/meristemGrowthEvidence";
import { plantSystemsFigure, primaryTissuesFigure } from "../src/learning/sectionFigures/meristemGrowthEvidenceFigures";

it("separates meristem position and growth direction, then maps the three primary tissues", () => {
  expect(plantSystemsFigure.draw(0, 0).readout).toEqual([expect.stringContaining("Sürgün sistemi gövde, yaprak, çiçek ve meyveyi taşır")]);
  expect(plantSystemsFigure.draw(0, 1).readout).toEqual([expect.stringContaining("Kök ucu meristemi kaliptranın gerisinde")]);
  const lateral = plantSystemsFigure.draw(0, 2).els.filter((element) => element.k === "vec");
  expect(lateral.map((arrow) => Math.sign(arrow.b[0] - arrow.a[0]))).toEqual([-1, 1]);
  const tissues = primaryTissuesFigure.draw(0, 2);
  expect(tissues.els.filter((element) => element.k === "vec")).toHaveLength(3);
  expect(tissues.readout?.[0]).toContain("birincil iletim dokusu prokambiyumdan");
});

it("keeps the pre-existing root-zone diagram beside the new figures in both readings", () => {
  const guide = studyGuide("ayt-meristem-doku");
  const sheet = studyCheatSheet("detail-342");
  for (const content of [guide, sheet]) {
    for (const title of [plantSystemsTitle, primaryTissuesTitle, "Kök ucundaki sıralı bölgeler"]) {
      expect(content?.sections.filter((section) => section.title === title)).toHaveLength(1);
      expect(content?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
    }
  }
});
