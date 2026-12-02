import { expect, it } from "vitest";
import { reactionStageBarriers, reactionStageBarriersFigure } from "../src/learning/reactionStageBarriers";

it("measures each forward barrier from the level immediately before its peak", () => {
  expect(reactionStageBarriers({ initial: 20, peak1: 68, intermediate: 40, peak2: 82, final: 30 }))
    .toEqual({ first: 48, second: 42, net: 10 });
  expect(reactionStageBarriers({ initial: 10, peak1: 60, intermediate: 40, peak2: 50, final: 30 }))
    .toEqual({ first: 50, second: 10, net: 20 });
  for (const [step, label] of ["48", "42", "+10"].entries()) {
    const { els, readout } = reactionStageBarriersFigure.draw(0, step);
    expect(els.some((element) => element.k === "text" && element.s === label)).toBe(true);
    expect(readout?.[0]).toContain(`= ${label} kJ/mol.`);
  }
});
