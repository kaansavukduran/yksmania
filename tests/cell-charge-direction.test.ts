import { expect, it } from "vitest";
import { rechargeableCellTitle, rechargeableExampleTitle } from "../src/learning/cellChargeDirection";
import { cellChargeDirectionFigures } from "../src/learning/sectionFigures/cellChargeDirectionFigures";

it("reverses the two external circuit arrows and keeps terminal labels fixed", () => {
  const figure = cellChargeDirectionFigures[rechargeableCellTitle];
  const used = figure.draw(0, 0);
  const charged = figure.draw(0, 1);
  expect(used.readout).toEqual(["Dış akım akünün + ucundan çıkar.", "Enerji aküden dış devreye aktarılır."]);
  expect(charged.readout).toEqual(["Dış akım akünün + ucuna girer.", "Enerji şarj cihazından aküye aktarılır."]);
  const usedArrows = used.els.filter(e => e.k === "vec");
  const chargedArrows = charged.els.filter(e => e.k === "vec");
  expect(usedArrows).toHaveLength(2);
  expect(chargedArrows.map(e => [e.a, e.b])).toEqual(usedArrows.map(e => [e.b, e.a]));
  for (const symbol of ["+", "−"]) {
    const oldLabel = used.els.find(e => e.k === "text" && e.s === symbol);
    expect(oldLabel).toBeDefined();
    expect(charged.els).toContainEqual(oldLabel);
  }
  expect(cellChargeDirectionFigures[rechargeableExampleTitle].draw()).toEqual(charged);
});
