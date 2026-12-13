import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { PrintPress, PrintBinomialFigure, PrintSelectionFigure } from "../src/learning/PrintBlocksFigure";
import { blocks, initialBlocks, pascalRow, readPrint, toggleBlock, type Block } from "../src/learning/printBlocks";

function orders(): Block[][] {
  const all: Block[][] = [[]];
  for (const current of all) {
    for (const block of blocks) if (!current.includes(block)) all.push([...current, block]);
  }
  return all;
}

it("65 basış sırasını 16 farklı baskı desenine indirger ve katsayıları bağımsız Pascal satırı ile eşler", () => {
  const sequences = orders();
  expect(sequences).toHaveLength(65);
  const expected = [1, 4, 6, 4, 1];
  expect(pascalRow).toEqual(expected);
  const unique = new Set<string>();
  for (const order of sequences) {
    const row = readPrint(order);
    unique.add(row.selected.join(","));
    expect(row.selected).toEqual([...order].sort((a,b) => a-b));
    expect(readPrint([...order].reverse())).toEqual(row);
    const size = order.length;
    expect(row.k).toBe(size);
    expect(row.coefficient).toBe(expected[size]);
    expect(row.term).toBe(["1", "4x", "6x²", "4x³", "x⁴"][size]);
    expect(row.ways).toContainEqual(row.selected);
    expect(row.ways.every(group => group.length === size)).toBe(true);
    expect(new Set(row.ways.map(group => group.join(","))).size).toBe(row.coefficient);
    const paper = renderToStaticMarkup(createElement(PrintPress, { selected: row.selected }));
    for (const block of blocks) {
      expect(paper).toContain('data-block="' + block + '" data-leaf="' + order.includes(block) + '"');
    }
  }
  expect(unique.size).toBe(16);
});

it("kalıp çıkarılıp yeniden eklendiğinde yalnız sıra değişir", () => {
  const removed = toggleBlock(initialBlocks, 1);
  expect(removed).toEqual([3]);
  const restored = toggleBlock(removed,1);
  expect(restored).toEqual([3,1]);
  expect(initialBlocks).toEqual([1,3]);
  expect(readPrint(initialBlocks)).toEqual(readPrint(restored));
});

it("iki kopya kağıdında farklı çözümlü örneği sabit olarak sunar", () => {
  const selection = renderToStaticMarkup(createElement(PrintSelectionFigure, { reference:true }));
  const binomial = renderToStaticMarkup(createElement(PrintBinomialFigure, { reference:true }));
  expect(selection).toContain("C(4, 2) = 6");
  expect(selection).toContain("1 → 3 ve 3 → 1");
  expect(binomial).toContain("x · 1 · x · x = x³. Açılımdaki terim: 4x³.");
  expect(binomial).toContain("C(4, 3) = 4");
  expect(selection + binomial).not.toMatch(/<button|<input|<select/);
});
