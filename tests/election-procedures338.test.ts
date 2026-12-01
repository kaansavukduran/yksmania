import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { electionProceduresTitle, electionProceduresFigure } from "../src/learning/electionProcedures338";
import { studyGuide } from "../src/learning/guides";

it("marks the documented 1946 and 1950 dates in opposite voting and counting cells", () => {
  expect(electionProceduresFigure.steps).toEqual(["1946", "1950"]);
  for (const [step, year, place, readout] of [
    [0, "1946", [3.7, 1.05], "21 Temmuz 1946. Oy verme: açık. Sayım: gizli."],
    [1, "1950", [7.9, 3.15], "14 Mayıs 1950. Oy verme: gizli. Sayım: açık."],
  ] as const) {
    const frame = electionProceduresFigure.draw(0, step);
    const selected = frame.els.filter((element) => element.k === "text" && element.tone === "a");
    expect(selected).toEqual([expect.objectContaining({ p: place, s: year })]);
    expect(frame.readout?.[0]).toContain(readout);
  }
});

it("teaches the same procedure, law and worked example in the lesson and separate sheet", () => {
  const guide = studyGuide("ikinci-dunya-savasi-sonrasi");
  const sheet = studyCheatSheet("detail-249");
  const guideSection = guide?.sections.find(({ title }) => title === electionProceduresTitle);
  const sheetSection = sheet?.sections.find(({ title }) => title === electionProceduresTitle);
  expect(guideSection?.table?.rows.map((row) => row.slice(0, 4))).toEqual([
    ["21 Temmuz 1946", "Açık", "Gizli", "4918"],
    ["14 Mayıs 1950", "Gizli", "Açık", "5545"],
  ]);
  expect(sheetSection?.table).toBe(guideSection?.table);
  expect(sheetSection?.figureTitle).toBe(electionProceduresTitle);
  expect(sheet?.examples.find(({ title }) => title === "Oy vermeyi ve sayımı ayrı ayrı karşılaştır")).toMatchObject({
    answer: expect.stringContaining("14 Mayıs 1950"),
    stepFigures: [undefined, undefined, electionProceduresTitle],
  });
});
