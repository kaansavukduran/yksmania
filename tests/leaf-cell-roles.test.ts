import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import {
  CellDetail,
  CellMineralFigure,
  CellWaterFigure,
  LeafOverview,
} from "../src/learning/LeafCellRolesFigure";
import {
  evaluateRole,
  regions,
  roleChoices,
  stationList,
} from "../src/learning/leafCellRoles";

it("anchors four different locations and gives exactly one matching function or mineral for each close-up", () => {
  const correct = {
    cytosol: "Çözücü ortam sağlama",
    vacuole: "Turgor basıncına katkı",
    chloroplast: "Magnezyum",
    nucleus: "Fosfat grubu",
  };
  for (const route of ["water", "mineral"] as const)
    for (const key of stationList[route]) {
      const hits = roleChoices[route].filter(
        (c) => evaluateRole(key, c).correct,
      );
      expect(hits).toEqual([correct[key]]);
      const svg = renderToStaticMarkup(
        createElement(LeafOverview, { region: key }),
      );
      expect(svg).toContain(
        'data-focus="' +
          key +
          '" cx="' +
          regions[key].x +
          '" cy="' +
          regions[key].y +
          '"',
      );
    }
});
it("keeps the question marker neutral in mineral close-ups then reveals the right matched structure", () => {
  for (const region of stationList.mineral) {
    const initial = renderToStaticMarkup(createElement(CellDetail, { region }));
    const answered = renderToStaticMarkup(
      createElement(CellDetail, { region, identified: true }),
    );
    expect(initial).toContain(">?</text>");
    expect(initial).not.toContain(regions[region].answer);
    expect(answered).toContain("Eşleşme: " + regions[region].answer + ".");
    expect(answered).toContain(
      region === "chloroplast" ? ">Mg</text>" : ">P</text>",
    );
  }
});
it("moves the vacuole and pressure arrows with the same moisture choice while the wall stays fixed", () => {
  const overview = (low: boolean) =>
    renderToStaticMarkup(
      createElement(LeafOverview, { region: "vacuole", low }),
    );
  const detail = (low: boolean) =>
    renderToStaticMarkup(createElement(CellDetail, { region: "vacuole", low }));
  const full = overview(false),
    low = overview(true);
  expect(full).not.toContain("scale(.78)");
  expect(low).toContain("scale(.78)");
  expect(low.match(/<path d="M40 56[^"]+/g)).toEqual(
    full.match(/<path d="M40 56[^"]+/g),
  );
  expect(detail(false)).toContain('rx="56" ry="34"');
  expect(detail(true)).toContain('rx="37" ry="22"');
  expect(detail(false)).toContain('x1="51" x2="70"');
  expect(detail(true)).toContain('x1="62" x2="70"');
});
it("both worked sheets include legible overviews and solved details without scoring controls", () => {
  for (const Figure of [CellWaterFigure, CellMineralFigure]) {
    const html = renderToStaticMarkup(
      createElement(Figure, { reference: true }),
    );
    expect(html.match(/<svg role="img" aria-label=/g)).toHaveLength(4);
    expect(html).not.toMatch(/<button|<input|>\?<\/text>/);
  }
});
