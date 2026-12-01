import { expect, it } from "vitest";
import { buretEquivalenceML, buretTitration, buretTitrationTitle } from "../src/learning/buretTitration";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("reconciles the burette difference, concentration and the three pH regions", () => {
  expect(buretEquivalenceML).toBe(20);
  expect(buretTitration(20)).toMatchObject({
    baseMillimoles: 2, acidMillimoles: 2, resultingVolumeML: 45, acidM: 0.08, pH: 7, classification: "Nötr",
  });
  expect(buretTitration(19).pH).toBeCloseTo(2.64345, 4);
  expect(buretTitration(21).pH).toBeCloseTo(11.33724, 4);
  const sheet = studyCheatSheet("detail-435")!;
  expect(sheet.examples[0].stepFigures).toEqual([undefined, undefined, buretTitrationTitle]);
  expect(sheet.sections.find(({ figureTitle }) => figureTitle === buretTitrationTitle)?.table?.rows)
    .toEqual([["0", "0", "1,10"], ["19", "1,9", "2,64"], ["20", "2", "7,00"], ["21", "2,1", "11,34"]]);
  const figure = sectionFigures["ayt-titrasyon"][buretTitrationTitle];
  expect(figure.param?.init).toBe(20);
  expect(figure.draw(20, 0).readout?.join(" ")).toContain("pH = 7");
});
