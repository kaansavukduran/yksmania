import { expect, it } from "vitest";
import { physicsFiguresFluidsCircuits } from "../src/learning/sectionFigures/physicsFiguresFluidsCircuits";

const model = physicsFiguresFluidsCircuits["sivilarin-kaldirma-kuvveti"]["Arşimet: yer değiştiren sıvının ağırlığı"];

it("displaces the submerged portion in either liquid and shows no arrow at zero", () => {
  for (const [step, liquid] of [ "Su", "Yağ" ].entries()) {
    for (const [percent, volume] of [[0, "0"], [25, "0,5"], [50, "1"], [75, "1,5"], [100, "2"]] as const) {
      const frame = model.draw(percent, step);
      expect(frame.readout?.[0]).toBe(`${liquid}. Batan hacim ${volume} L, taşan hacim ${volume} L.`);
      expect(frame.els.filter((element) => element.k === "vec")).toHaveLength(percent === 0 ? 0 : 1);
    }
  }
});

it("draws an upward arrow proportional to the liquid density for the same submerged volume", () => {
  const lengths = [0, 1].map((step) => {
    const arrow = model.draw(100, step).els.find((element) => element.k === "vec");
    if (arrow?.k !== "vec") throw Error("Missing buoyancy arrow");
    expect(arrow.a[0]).toEqual(arrow.b[0]);
    expect(arrow.b[1]).toBeGreaterThan(arrow.a[1]);
    return arrow.b[1] - arrow.a[1];
  });
  expect(lengths[1] / lengths[0]).toBeCloseTo(0.8);
});
