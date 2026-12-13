import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { reportRows, reports } from "../src/learning/waterReport";
import WaterReportFigure from "../src/learning/WaterReportFigure";

it("keeps İSKİ plant order, units, ranks and the open upper limit intact", () => {
  const h = reportRows("hardness");
  expect(h.map(r => r.plant)).toEqual(["Elmalı", "Kağıthane 1", "Taşoluk"]);
  expect(h.map(r => r.shown)).toEqual(["124", "212", "155"]);
  expect(h.map(r => r.band)).toEqual(["Sert", "Çok sert", "Sert"]);
  expect(reportRows("nitrate").map(r => r.shown)).toEqual(["5,80", "4,87", "1,89"]);
  expect(reportRows("leadBelow").every(r => r.open && r.shown === "<2,0")).toBe(true);
  expect(reports.hardness.choices[reports.hardness.answer]).toContain("Kağıthane 1");
  expect(reports.nitrate.choices[reports.nitrate.answer]).toContain("Elmalı’nın");
  expect(reports.leadBelow.choices[reports.leadBelow.answer]).toContain("belirlenemez");
  expect(h[1].fraction).toBeCloseTo(212 / 240);
  expect(reportRows("nitrate")[1].fraction).toBeCloseTo(4.87 / 6);
});
it("shows all three worked comparisons on paper and only the selected one in the lesson", () => {
  const paper = renderToStaticMarkup(createElement(WaterReportFigure, { reference: true }));
  expect(paper.match(/<table/g)).toHaveLength(3);
  expect(paper.match(/scope="row"/g)).toHaveLength(9);
  expect(paper.match(/<circle/g)).toHaveLength(3);
  expect(paper).not.toMatch(/<button|<input|NaN|Infinity/);
  expect(paper).toContain(reports.leadBelow.why);
  const lesson = renderToStaticMarkup(createElement(WaterReportFigure, {}));
  expect(lesson.match(/<table/g)).toHaveLength(1);
  expect(lesson).not.toContain(reports.hardness.why);
});
