import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import AdenineLensFigure, { AdenineBoard } from "../src/learning/AdenineLensFigure";
import { adenineLens } from "../src/learning/adenineLens";

it("üç kart ve dört ipucu durumunda onaylı satırları ve fosfat çizimini okur", () => {
  const allowed = [
    ["DNA RNA ATP", "RNA ATP", "ATP", "ATP"],
    ["DNA RNA ATP", "DNA", "DNA RNA", "DNA"],
    ["DNA RNA ATP", "RNA ATP", "DNA RNA", "RNA"],
  ];
  for (const index of [0,1,2] as const) for (let mask=0; mask<4; mask++) {
    const data = adenineLens(index, !!(mask&1), !!(mask&2));
    const svg = renderToStaticMarkup(createElement(AdenineBoard, data));
    const marked = [...svg.matchAll(/data-card="(\w+)" data-match="true"/g)].map(m => m[1]);
    expect(marked.join(" ")).toBe(allowed[index][mask]);
    const bands = svg.split('data-card="').slice(1);
    expect(bands.map(s => s.split("data-phosphate=").length-1)).toEqual([1,1,3]);
    expect(bands.map(s => s.match(/>(d?R)<\/text>/)?.[1])).toEqual(["dR","R","R"]);
    expect(data.inference.startsWith("Tek aday")).toBe(marked.length === 1);
    expect(data.evidence.includes("fosfat")).toBe(!!(mask&2));
  }
});

it("aynı ipuçlarında kapalı kartı görünür veya erişilebilir metinle ele vermez", () => {
  expect(adenineLens(0,false,false)).toEqual(adenineLens(1,false,false));
  expect(adenineLens(2,false,false)).toEqual(adenineLens(1,false,false));
  expect(adenineLens(0,true,false)).toEqual(adenineLens(2,true,false));
  expect(adenineLens(1,false,true)).toEqual(adenineLens(2,false,true));
  expect(adenineLens(0,false,true).inference).toContain("enerji");
  expect(adenineLens(1,true,false).inference).toContain("kalıtsal");
  expect(adenineLens(2,true,true).inference).toContain("haberci RNA");
});

it("kağıtta riboz ve tek fosfatı aynı örnekte çözümlü gösterir", () => {
  const sheet = renderToStaticMarkup(createElement(AdenineLensFigure, { reference: true }));
  expect(sheet).toContain("Adenin · Riboz · 1 fosfat");
  expect(sheet).toContain("Tek aday RNA birimi.");
  expect(sheet).not.toContain("<button");
});
