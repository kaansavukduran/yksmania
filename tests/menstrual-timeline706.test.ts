import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { menstrual020 } from "../src/learning/forge020Biology";
import { studyGuide } from "../src/learning/guides";
import { sameDayCycleTitle } from "../src/learning/menstrualCycleReading";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("moves all four hormone readings and the endometrium marker to the selected day", () => {
  const figure = sectionFigures["ureme-menstrual-dongu"]["LH tepesi ve ovulasyon"];
  expect(figure.param).toMatchObject({ min: 1, max: 28, step: 1 });
  const days = [1, 3, 12, 14, 21, 28];
  const positions = days.map(day => {
    const frame = figure.draw(day, 0);
    const sample = menstrual020(day, false);
    expect(frame.readout?.[0]).toBe(`Gün ${day}. Yumurtalık: ${sample.ovarian}. Rahim: ${sample.uterine}.`);
    expect(frame.readout?.[1]).toContain(`FSH ${Math.round(sample.fsh)}, LH ${Math.round(sample.lh)}, östrojen ${Math.round(sample.estrogen)}, progesteron ${Math.round(sample.progesterone)}`);
    const markers = frame.els.flatMap(element => element.k === "circle" && element.r === 6 ? [element.c[0]] : []);
    expect(markers).toHaveLength(5);
    expect(new Set(markers).size).toBe(1);
    return markers[0];
  });
  expect(positions).toEqual([...positions].sort((left, right) => left - right));
  expect(new Set(positions).size).toBe(days.length);
  expect(menstrual020(14, false).lh).toBeGreaterThan(menstrual020(15, false).lh);
});

it("makes the simultaneous stages readable as the same selectable table in both readers", () => {
  for (const reader of [studyGuide("ureme-menstrual-dongu"), studyCheatSheet("detail-324")]) {
    const [section] = reader?.sections.filter(section => section.title === sameDayCycleTitle) ?? [];
    expect(section?.table?.rowHeaders).toBe(true);
    expect(section?.table?.rows[0].slice(0, 3)).toEqual(["3", "Folikül gelişimi", "Kanama"]);
    expect(section?.table?.rows[3].slice(0, 3)).toEqual(["21", "Korpus luteum", "Salgı"]);
  }
});
