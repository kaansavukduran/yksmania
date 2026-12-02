import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { geographyBranchesExampleTitle, geographyBranchesFigure, geographyBranchesTitle } from "../src/learning/geographyBranches";
import { osymRows } from "../src/learning/osym";

it("links the 2019 geography source to the branch model and worked example", () => {
  expect(osymRows.find(({ y, e, test, q }) => y === 2019 && e === "TYT" && test === "Sosyal Bilimler" && q === 6))
    .toMatchObject({ a: "A", physicalPage: 18, topic: "detail-37" });
  const labels = geographyBranchesFigure.picks?.map(({ label }) => label);
  expect(labels).toEqual(expect.arrayContaining(["Nüfus", "Siyasi", "Toprak", "Bitki"]));
  const sheet = studyCheatSheet("detail-37");
  expect(sheet?.sections.find(({ title }) => title === geographyBranchesTitle)?.table?.rows).toHaveLength(6);
  expect(sheet?.examples.find(({ title }) => title === geographyBranchesExampleTitle)?.stepFigures).toContain(geographyBranchesTitle);
});
