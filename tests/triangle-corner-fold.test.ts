import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";
import { dist, dot, sub } from "../src/learning/sectionFigures/figureKit";
import { triangleCornerFold, triangleCornerFoldExampleTitle, triangleCornerFoldTitle } from "../src/learning/triangleCornerFold";

it("keeps the crease perpendicular and both vertices equally distant at each selectable angle", () => {
  for (const angle of [25, 30, 35, 40]) {
    const { a, b, c, d, e, ae, bd, ac } = triangleCornerFold(angle);
    expect(dist(e, b)).toBeCloseTo(ae);
    expect(dot(sub(d, e), sub(a, b))).toBeCloseTo(0);
    expect(dot(sub(b, a), sub(c, a))).toBeCloseTo(0);
    expect(dist(d, a)).toBeCloseTo(bd);
    expect(dist(d, c)).toBeCloseTo(bd);
    expect(bd).toBe(4);
    expect(ac).toBeCloseTo(8 * Math.sin(angle * Math.PI / 180));
  }
  expect(triangleCornerFold(25).ac).toBeLessThan(4);
  expect(triangleCornerFold(30).ac).toBeCloseTo(4);
  expect(triangleCornerFold(35).ac).toBeGreaterThan(4);
});

it("retains the official booklet anchor and uses the original fold model in the worked sheet", () => {
  expect(osymRows.find(({ e, y, test, q }) => e === "TYT" && y === 2019 && test === "Temel Matematik" && q === 31))
    .toMatchObject({ a: "D", physicalPage: 31, topic2: "topic-tyt-geo-ucgende-acilar-031" });
  const sheet = studyCheatSheet("topic-tyt-geo-ucgende-acilar-031");
  expect(sheet?.examples.find(({ title }) => title === triangleCornerFoldExampleTitle)?.stepFigures)
    .toContain(triangleCornerFoldTitle);
});
