import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { formationEnergy, formationEnergyTitle, formationExampleTitle } from "../src/learning/formationEnergy";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps the stoichiometric totals and shows a shorter downward arrow for steam", () => {
  expect(formationEnergy(-286)).toEqual({ products: -966, difference: -891 });
  expect(formationEnergy(-242)).toEqual({ products: -878, difference: -803 });
  const figure = sectionFigures["ayt-entalpi-bag-hess"][formationEnergyTitle];
  const drop = (step: number) => {
    const arrow = figure.draw(0, step).els.find((el) => el.k === "vec" && el.tone === "warn");
    if (arrow?.k !== "vec") throw new Error("ΔH oku eksik");
    expect(arrow.a[0]).toBe(arrow.b[0]);
    return arrow.a[1] - arrow.b[1];
  };
  expect(drop(0)).toBeGreaterThan(drop(1));
  expect(drop(0) / drop(1)).toBeCloseTo(891 / 803, 9);
});

it("attaches the original example's final step and the comparison table to the shared model", () => {
  const sheet = studyCheatSheet("detail-424")!;
  expect(sheet.sections.find(({ title }) => title === formationEnergyTitle)?.table?.rows)
    .toEqual([["Sıvı su", "−75", "−966", "−891"], ["Su buharı", "−75", "−878", "−803"]]);
  expect(sheet.examples.find(({ title }) => title === formationExampleTitle)?.stepFigures)
    .toEqual([undefined, undefined, formationEnergyTitle]);
});
