import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import {
  postwarAlignmentFigure, postwarAlignmentTitle, postwarEconomyFigure, postwarEconomyTitle,
} from "../src/learning/postwarPolicy339";

it("keeps each date on the appropriate timeline lane and explains the institution or action", () => {
  const expected = [
    ["12 Mart 1947", 1947, 1], ["4 Nisan 1949", 1949, 0],
    ["8 Ağustos 1949", 1949, 1], ["1950", 1950, 2],
    ["18 Şubat 1952", 1952, 0], ["14 Mayıs 1955", 1955, 0],
  ] as const;
  for (const [step, [date, year, lane]] of expected.entries()) {
    const frame = postwarAlignmentFigure.draw(0, step);
    const current = frame.els.filter((element) => element.k === "ball" && element.tone === "a");
    expect(current).toHaveLength(1);
    expect(current[0]).toMatchObject({ c: [(year - 1947) * 1.03 + 1.30, 4.7 - lane * 1.52] });
    expect(frame.readout?.[0]).toContain(date);
  }
  const council = postwarAlignmentFigure.draw(0, 2).readout?.[0];
  expect(council).toContain("13 Nisan 1950");
  expect(postwarAlignmentFigure.draw(0, 4).readout?.[0]).toContain("20 Şubat’taki Lizbon");
});

it("shows both economic pathways without inventing a magnitude or a single-cause rule", () => {
  const farm = postwarEconomyFigure.draw(0, 0);
  const roads = postwarEconomyFigure.draw(0, 1);
  expect(farm.readout?.[0]).toContain("iş olanakları, toprağa erişim ve geçim koşulları");
  expect(roads.readout?.[0]).toContain("karayolu yatırımları öncelik kazandı");
  for (const frame of [farm, roads]) {
    expect(frame.els.filter((element) => element.k === "poly")).toHaveLength(3);
    expect(frame.els.filter((element) => element.k === "vec")).toHaveLength(2);
  }
});

it("registers the same evidence tables and worked figures in the course and separate sheet", () => {
  const guide = studyGuide("ikinci-dunya-savasi-sonrasi");
  const sheet = studyCheatSheet("detail-249");
  for (const title of [postwarAlignmentTitle, postwarEconomyTitle]) {
    expect(guide?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
    expect(sheet?.sections.find((section) => section.title === title)?.table).toBe(guide?.sections.find((section) => section.title === title)?.table);
    expect(sheet?.examples.some((example) => example.stepFigures?.includes(title))).toBe(true);
  }
});
