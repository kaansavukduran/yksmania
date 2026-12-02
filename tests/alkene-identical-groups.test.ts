import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { chemistryFiguresAyt2 } from "../src/learning/sectionFigures/chemistryFiguresAyt2";

it("retains the first three cases and distinguishes two methyl groups on the right", () => {
  const title = "Cis–trans için önce iki karbonu incele";
  const figure = chemistryFiguresAyt2["ayt-alkenler"][title];
  expect(figure.steps).toEqual(["cis-2-büten", "trans-2-büten", "1-büten", "2-metil-2-büten"]);
  const fourth = figure.draw(0, 3);
  const groups = fourth.els.filter((element) => element.k === "text" && ["CH₃", "H"].includes(element.s));
  expect(groups.map((group) => group.k === "text" && group.s)).toEqual(["CH₃", "H", "CH₃", "CH₃"]);
  expect(fourth.readout?.[0]).toContain("Sağ karbon iki CH₃ taşır.");
  const example = studyCheatSheet("detail-451")?.examples.find(({ title }) => title === "Geometrik çift mümkün mü?");
  expect(example?.stepFigures?.[1]).toBe(title);
});
