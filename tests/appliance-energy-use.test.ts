import { expect, it } from "vitest";
import { applianceEnergyExampleTitle, applianceEnergySupplement, applianceEnergyTitle, applianceEnergyUse, applianceRows } from "../src/learning/applianceEnergyUse";
import { applianceEnergyFigures } from "../src/learning/sectionFigures/applianceEnergyFigures";

it("keeps all seven source table rows in kW, hours and kWh", () => {
  const expected = [7.2, 2, 6, 1, 0.5, 0.6, 2.4];
  const percentages = [0, 25, 50, 75, 100];
  for (const [index, item] of applianceRows.entries()) {
    for (const percent of percentages) {
      const state = applianceEnergyUse(index, percent);
      expect(state.power).toBe(item.power);
      expect(state.hours).toBeCloseTo(item.hours * percent / 100);
      expect(state.energy).toBeCloseTo(expected[index] * percent / 100);
    }
  }
  expect(applianceEnergySupplement.table.rows).toHaveLength(expected.length);
  expect(applianceEnergySupplement.table.rows[0]).toEqual(["Buzdolabı", "0,3 kW", "24 saat", "7,2 kWh"]);
});

it("keeps the axes identical and shows only one consumption area per example step", () => {
  const figure = applianceEnergyFigures[applianceEnergyExampleTitle];
  const fridge = figure.draw(0, 0);
  const oven = figure.draw(0, 1);
  expect(fridge.els).toHaveLength(oven.els.length);
  expect(fridge.els.slice(2)).toEqual(oven.els.slice(2));
  expect(fridge.els[0]).not.toEqual(oven.els[0]);
  expect(fridge.readout[0]).toContain("7,2 kWh");
  expect(oven.readout[0]).toContain("2 kWh");
  const lesson = applianceEnergyFigures[applianceEnergyTitle];
  expect(lesson.draw(0, 0).els).toHaveLength(lesson.draw(100, 0).els.length - 1);
});
