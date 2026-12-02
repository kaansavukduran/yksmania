import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { limitHistoryExampleTitle, limitHistoryTitle, unitInscribedPolygon } from "../src/learning/limitHistory";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("draws on-circle vertices and independently measures decreasing missing area", () => {
  let previousGap = Math.PI;
  for (let sides = 4; sides <= 24; sides += 2) {
    const { area, gap, vertices } = unitInscribedPolygon(sides);
    const drawn = sectionFigures["ayt-limit-sureklilik"][limitHistoryTitle].draw(sides, 0).els;
    const polygon = drawn.filter((element) => element.k === "poly")[0];
    let crossSum = 0;
    expect(polygon.ps).toHaveLength(sides);
    for (const [index, [x, y]] of polygon.ps.entries()) {
      const [nextX, nextY] = polygon.ps[(index + 1) % sides];
      expect(Math.hypot(x, y)).toBeCloseTo(1, 12);
      crossSum += x * nextY - y * nextX;
    }
    expect(vertices).toEqual(polygon.ps);
    expect(area).toBeCloseTo(crossSum / 2, 12);
    expect(gap).toBeGreaterThan(0);
    expect(gap).toBeLessThan(previousGap);
    previousGap = gap;
  }
  expect(unitInscribedPolygon(12).area).toBeCloseTo(3, 12);
});

it("uses the source-linked historical section and same figure in the separate sheet", () => {
  const section = studyGuide("ayt-limit-sureklilik")?.sections.at(-1);
  expect(section?.title).toBe(limitHistoryTitle);
  expect(section?.paragraphs.join(" ")).toMatch(/Cauchy, 1821.*Kâmûs-ı Riyâziyyât.*Âsâr-ı Bâkıye/);
  expect(studyCheatSheet("detail-474")?.sections.at(-1)?.table).toBe(section?.table);
  const example = studyCheatSheet("detail-474")?.examples.at(-1);
  expect(example?.title).toBe(limitHistoryExampleTitle);
  expect(example?.stepFigures?.[0]).toBe(limitHistoryTitle);
});
