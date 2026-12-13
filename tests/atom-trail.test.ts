import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { atomIds, atomTrail } from "../src/learning/atomTrail";
import AtomTrailFigure, { AtomFrame } from "../src/learning/AtomTrailFigure";

it("her atom üç durumda da aynı kimlikle izlenir ve doğru sayıda bağ yapar", () => {
  expect(atomIds.map(id => id[0]).sort()).toEqual(["C","H","H","O","O","O"]);
  for (const id of atomIds) for (const stage of ["before","gas","acid"] as const) {
    const frame = atomTrail(stage, id);
    const valence = frame.bonds.reduce((sum,[a,b,n]) => sum + (id === a || id === b ? n : 0), 0);
    expect(valence).toBe(id === "C" ? 4 : id[0] === "O" ? 2 : 1);
    const gasAtom = id === "C" || id === "O1" || id === "O2";
    expect(frame.species).toBe(stage === "acid" ? "H₂CO₃" : gasAtom ? "CO₂" : "H₂O");
    const [x,y] = frame.points[id];
    expect(Math.min(x,300-x,y,194-y,Math.abs(y-53))).toBeGreaterThan(24);
    expect(y < 53).toBe(stage === "gas" && gasAtom);
    for (const other of atomIds) if (other !== id) {
      const [a,b] = frame.points[other];
      expect(Math.hypot(x-a,y-b)).toBeGreaterThan(42);
    }
    const svg = renderToStaticMarkup(createElement(AtomFrame, {row:frame}));
    expect(svg.match(/data-atom=/g)).toHaveLength(6);
    expect(svg.match(/data-ring=/g)).toHaveLength(1);
    expect(svg).toContain(`data-ring="${id}"`);
    expect(svg).not.toMatch(/NaN|Infinity/);
  }
});

it("gaz fazında iç bağlar korunur, asitte suyun oksijeni karbonla tek bağ yapar", () => {
  const before = atomTrail("before","O3");
  const acid = atomTrail("acid","O3");
  expect(atomTrail("gas","O3").bonds).toEqual(before.bonds);
  expect(before.neighbors).toEqual(["H (tek bağ)","H (tek bağ)"]);
  expect(acid.neighbors).toEqual(["C (tek bağ)","H (tek bağ)"]);
  expect(acid.bonds).toContainEqual(["O2","H2",1]);
  expect(atomTrail("acid","C").neighbors).toEqual(["O (çift bağ)","O (tek bağ)","O (tek bağ)"]);
});

it("Kopya Kağıdı suyun oksijenini önce ve sonra aynı halkayla gösterir", () => {
  const html = renderToStaticMarkup(createElement(AtomTrailFigure, {reference:true}));
  expect(html.match(/data-ring="O3"/g)).toHaveLength(2);
  expect(html).toContain("Sudaki O önce H₂O, sonra H₂CO₃ içinde.");
  expect(html).not.toMatch(/<input|<button/);
});
