import { expect, it } from "vitest";
import { rumeliCrossingCases, rumeliCrossingFigure } from "../src/learning/rumeliCrossingEvidence";

it("adds the sea route and fort only when the selected evidence warrants it", () => {
  expect(rumeliCrossingCases.map(({ evidence }) => evidence)).toEqual(["land", "naval", "base"]);
  const [land, naval, base] = rumeliCrossingCases.map((_, index) => rumeliCrossingFigure.draw(0, 0, index));
  expect(land.els.filter(({ k }) => k === "vec")).toHaveLength(0);
  expect(naval.els.filter(({ k }) => k === "vec")).toHaveLength(1);
  expect(base.els.filter(({ k }) => k === "vec")).toHaveLength(2);
  expect(land.readout?.join(" ")).toContain("başka kanıt gerekir");
  expect(naval.readout?.join(" ")).toContain("yer bilgisi gerekir");
  expect(base.els).toContainEqual(expect.objectContaining({ k: "text", s: "Çimpe üssü" }));
  expect(naval.els).not.toContainEqual(expect.objectContaining({ k: "text", s: "Çimpe üssü" }));
});
