import { expect, it } from "vitest";
import { chargeChain, chargeChainExampleTitle, chargeChainFigure, chargeChainTitle } from "../src/learning/chargeSignChain";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";

it("finds exactly the two valid assignments and draws the same arrows when all signs flip", () => {
  const signs = [1, -1] as const;
  const allowed = signs.flatMap((K) => signs.flatMap((L) => signs.map((M) => ({ K, L, M }))))
    .filter(({ K, L, M }) => K * L === 1 && L * M === -1);
  expect(signs.map(chargeChain)).toEqual(allowed);
  for (const pick of [0, 1]) {
    const elements = chargeChainFigure.draw(0, 2, pick).els;
    const arrows = elements.filter((element) => element.k === "vec");
    expect(arrows.map(({ a, b }) => Math.sign(b[0] - a[0]))).toEqual([-1, 1, 1, -1]);
    const displayedSigns = elements.filter((element) => element.k === "ball").map(({ label }) => label);
    expect(displayedSigns).toEqual(pick === 0 ? ["+", "+", "+", "−"] : ["−", "−", "−", "+"]);
  }
});

it("preserves the official anchor and connects the solution and sign table to the sheet", () => {
  expect(osymRows.find(({ y, e, test, q }) => y === 2018 && e === "TYT" && test === "Fen Bilimleri" && q === 5))
    .toMatchObject({ a: "D", physicalPage: 35, topic: "detail-122" });
  const sheet = studyCheatSheet("detail-122");
  expect(sheet?.sections.find(({ title }) => title === chargeChainTitle)?.table?.rows).toEqual([["+", "+", "−"], ["−", "−", "+"]]);
  expect(sheet?.examples.find(({ title }) => title === chargeChainExampleTitle)?.stepFigures).toContain(chargeChainTitle);
});
