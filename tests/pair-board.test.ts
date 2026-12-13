import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { pairBoardTitle, placement, productBoard, samePair, type Pair } from "../src/learning/pairBoard";
import PairBoardFigure from "../src/learning/PairBoardFigure";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

describe("Kartezyen çarpımın satır ve sütunları", () => {
  it("maps each choice to exactly one column and row in either order", () => {
    for (const product of ["AB", "BA"] as const) {
      const board = productBoard(product);
      expect(board.points).toHaveLength(6);
      expect(new Set(board.points.map(p => p.join(","))).size).toBe(6);
      expect(board.rows).toEqual(product === "AB" ? [3, 1] : [5, 3, 1]);
      for (const target of board.points) for (const attempted of board.points) {
        expect(placement(target, attempted).correct).toBe(target[0] === attempted[0] && target[1] === attempted[1]);
      }
    }
    const ab = productBoard("AB").points;
    const ba = productBoard("BA").points;
    expect(ab.map(([x, y]) => [y, x]).sort()).toEqual([...ba].sort());
    expect(ab).toContainEqual([5, 1]);
    expect(ba).not.toContainEqual([5, 1]);
    expect(ab.filter(p => ba.some(q => samePair(p, q)))).toHaveLength(4);
  });
  it("explains reversals separately from an incorrect horizontal or vertical selection", () => {
    const desired: Pair = [3, 1];
    expect(placement(desired, [1, 3]).message).toContain("ters sıradaki");
    expect(placement(desired, [3, 3]).message).toContain("Sütun doğru");
    expect(placement(desired, [1, 1]).message).toContain("Satır doğru");
    expect(placement(desired, [5, 3]).message).toContain("Hem sütunu hem satırı");
    expect(placement([3, 3], [3, 3]).correct).toBe(true);
  });
  it("keeps the earlier teaching and appends one worked grid for each product order on the sheet", () => {
    for (const sections of [studyGuide("kartezyen-carpim")!.sections, studyCheatSheet("detail-223")!.sections]) {
      expect(sections.some(s => s.title === "Koordinat gösterimi ayrık noktaların kümesidir")).toBe(true);
      expect(sections.filter(s => s.title === pairBoardTitle)).toHaveLength(1);
      expect(sections.at(-1)).toMatchObject({title: pairBoardTitle, figureTitle: pairBoardTitle});
    }
    const paper=renderToStaticMarkup(createElement(PairBoardFigure, {reference:true}));
    expect(paper.match(/data-pair="/g)).toHaveLength(12);
    expect(paper.match(/data-marked="true"/g)).toHaveLength(2);
    expect(paper).toContain("(1, 5)");
    expect(paper).not.toContain("<button");
  });
});
