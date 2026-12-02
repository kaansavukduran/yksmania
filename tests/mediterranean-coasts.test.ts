import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { coastSites, mediterraneanCoastsExampleTitle, mediterraneanCoastsFigure, mediterraneanCoastsTitle } from "../src/learning/mediterraneanCoasts";
import { osymRows } from "../src/learning/osym";

it("pins the last 25 questions and checks the original answer key", () => {
  const rows = osymRows.filter(({ y, e }) => y === 2019 && e === "TYT");
  const social = rows.filter(({ test }) => test === "Sosyal Bilimler");
  const keyByPage = ["DADA", "CABA", "CDC", "ECBA", "DEBE", "BDB", "EBC"];
  expect(rows).toHaveLength(125);
  expect(rows.every(({ physicalPage }) => Number.isInteger(physicalPage))).toBe(true);
  expect(social.map(({ q }) => q)).toEqual(Array.from({ length: 25 }, (_, index) => index + 1));
  expect(social.map(({ a, physicalPage }) => [a, physicalPage])).toEqual(
    keyByPage.flatMap((key, index) => [...key].map((answer) => [answer, index + 17])),
  );
  expect(social[6]).toMatchObject({ q: 7, topic: "detail-60", a: "B" });
});

it("uses the same coastal points in the map, written comparison and worked example", () => {
  const [north, ...south] = coastSites;
  expect(north.lat).toBeGreaterThan(0);
  expect(south.every(({ lat }) => lat < 0)).toBe(true);
  const range = coastSites.filter(({ climate }) => climate === "Akdeniz");
  expect(range.map(({ drySeason }) => drySeason)).toEqual(["Yaz (haziran–ağustos)", "Yaz (aralık–şubat)"]);
  expect(new Set(range.map(({ vegetation }) => vegetation)).size).toBe(1);
  expect(mediterraneanCoastsFigure.draw(0, 3).readout?.join(" ")).toContain("Güney Yarım Küre");
  const sheet = studyCheatSheet("detail-60");
  expect(sheet?.sections.find(({ title }) => title === mediterraneanCoastsTitle)?.table?.rows).toHaveLength(4);
  expect(sheet?.examples.find(({ title }) => title === mediterraneanCoastsExampleTitle)?.stepFigures).toContain(mediterraneanCoastsTitle);
});
