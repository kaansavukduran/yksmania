import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { grainSort, grainSortExample, grainSortNote, grainSortTitle, sortTools } from "../src/learning/grainSort";
import GrainSortFigure from "../src/learning/GrainSortFigure";

it("ayırma aracı ve sıradan bağımsız olarak altı bilyenin hepsini korur", () => {
  const all = ["demir", "ahşap", "cam"];
  expect(grainSort({})).toEqual({ saved: [], input: all, result: null });
  expect(grainSort({ tool: 1 }).result).toMatchObject({ held: all, free: [], separated: false });
  expect(grainSort({ tool: 10 }).result).toMatchObject({ held: [], free: all, separated: false });
  expect(grainSort({ tool: 5 }).result).toMatchObject({ held: ["cam"], free: ["demir", "ahşap"] });
  expect(grainSort({ tool: "Mıknatıs" }).result).toMatchObject({ held: ["demir"], free: ["ahşap", "cam"] });
  for (const first of [5, "Mıknatıs"] as const) {
    for (const tool of sortTools) {
      const { saved, input, result } = grainSort({ first, tool });
      expect(saved).toEqual(first === 5 ? ["cam"] : ["demir"]);
      expect([...result!.held, ...result!.free].sort()).toEqual([...input].sort());
      expect([...saved, ...input].sort()).toEqual([...all].sort());
      const done = tool === (first === 5 ? "Mıknatıs" : 5);
      expect(result!.complete).toBe(done);
      if (done) expect(result!.free).toEqual(["ahşap"]);
    }
  }
  expect(grainSort({ first: 5, tool: 5 }).result!.why).toContain("aynı çapta");
  expect(grainSort({ first: "Mıknatıs", tool: "Mıknatıs" }).result!.why).toContain("zaten ayrıldı");
});

it("çözümlü kağıtta iki ayırma kesitini araç düğmeleri olmadan verir", () => {
  expect(grainSortNote.figureTitle).toBe(grainSortTitle);
  expect(grainSortNote.examples).toEqual([grainSortExample]);
  const paper = renderToStaticMarkup(createElement(GrainSortFigure, { reference: true }));
  expect(paper.match(/<svg/g)).toHaveLength(2);
  expect(paper.match(/data-kind=/g)).toHaveLength(10);
  expect(paper).toContain('data-gap="5"');
  expect(paper).toContain("Çekilen 2 demir. Kalan 2 ahşap.");
  expect(paper).not.toMatch(/<button|<input/);
});
