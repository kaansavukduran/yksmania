import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import GasRecordsFigure from "../src/learning/GasRecordsFigure";
import { gasEvidence, gasRecords, gasRecordsSupplement, gasSource, verdicts } from "../src/learning/gasRecords";

it("keeps Kerr’s 1790 observations and masses distinct from the instructional claims", () => {
  expect(gasRecords.map(r => [r.solid, r.grains, r.gas, r.pages])).toEqual([
    ["Katı yok", 0, false, "83–85"], ["Odun kömürü", 28, true, "85–86"], ["Demir", 274, true, "88"],
  ]);
  expect(gasRecordsSupplement.paragraphs).toContain(gasSource);
  expect(gasRecordsSupplement.examples[0].steps).toHaveLength(3);
});

it("requires the control for a difference and the iron record to refute necessity or equal masses", () => {
  const [yes, no, open] = verdicts;
  const cases = [
    [false, false, ["II"], [open, open, open]],
    [true, false, ["I", "II"], [yes, open, open]],
    [false, true, ["II", "III"], [open, no, no]],
    [true, true, ["I", "II", "III"], [yes, no, no]],
  ] as const;
  for (const [control, iron, ids, answers] of cases) for (const claim of [0, 1, 2] as const) {
    const state = gasEvidence(control, iron, claim);
    expect(state.rows.map(r => r.id)).toEqual(ids);
    expect(state.verdict).toBe(answers[claim]);
    expect(state.why.length).toBeGreaterThan(30);
  }
});

it("starts with II only and does not expose missing observations or feedback", () => {
  const scene = renderToStaticMarkup(createElement(GasRecordsFigure));
  expect(scene.match(/data-record=/g)).toHaveLength(1);
  expect(scene).toContain('data-record="II"');
  expect(scene).not.toContain("274 grain");
  expect(scene).not.toContain("Gaz toplanmadı.");
  for (const claim of [0, 1, 2] as const) expect(scene).not.toContain(gasEvidence(false, false, claim).why);
});

it("prints all sources, control, counterexample and limit with no controls", () => {
  const scene = renderToStaticMarkup(createElement(GasRecordsFigure, { reference: true }));
  expect(scene.match(/data-record=/g)).toHaveLength(3);
  for (const claim of [0, 1, 2] as const) expect(scene).toContain(gasEvidence(true, true, claim).why);
  expect(scene).toContain(gasSource);
  expect(scene).not.toContain("<button");
});
