import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { lifeExpectancyExampleTitle, lifeExpectancyMap, lifeExpectancyMapTitle, lifeExpectancyRegions } from "../src/learning/lifeExpectancyMap";
import { osymRows } from "../src/learning/osym";

it("keeps observed map classes separate and links the question to its historical source", () => {
  const row = osymRows.find(({ y, e, test, q }) => y === 2019 && e === "TYT" && test === "Sosyal Bilimler" && q === 9);
  expect(row).toMatchObject({ a: "C", physicalPage: 19, topic: "detail-65" });
  expect(lifeExpectancyRegions.map(({ code, group }) => [code, group])).toEqual([
    ["EGY", 1], ["SYR", 1], ["IRQ", 0], ["SAU", 1], ["IRN", 2], ["OMN", 2],
  ]);
  expect(lifeExpectancyMap.draw(0, 2).readout?.[0]).toBe("75–79 yıl · İran, Umman");
  const sheet = studyCheatSheet("detail-65");
  expect(sheet?.sections.find(({ title }) => title === lifeExpectancyMapTitle)?.table?.rows).toHaveLength(6);
  expect(sheet?.examples.find(({ title }) => title === lifeExpectancyExampleTitle)?.stepFigures).toContain(lifeExpectancyMapTitle);
});
