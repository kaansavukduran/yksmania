import { expect, it } from "vitest";
import { carryColumns, carryTarget, operationRows, polygonSquare, polygonTriangle, polygonValue } from "../src/learning/numberPlacements";
import { rowsForTopic, topicPatternSummary } from "../src/domain/osymPatterns";
import { osymRows } from "../src/learning/osym";

it("includes the closing edge and determines the sole matching integer", () => {
  expect(polygonValue(polygonSquare.vertices, polygonSquare.center)).toEqual({ differences: [4, 3, 6, 1], value: 18 });
  const matches = Array.from({ length: 30 }, (_, index) => index + 9).filter(x => {
    const triangle = polygonTriangle(x);
    return polygonValue(triangle.vertices, triangle.center).value === 18;
  });
  expect(matches).toEqual([9]);
});

it("traces carrying two and checks the unique matching digits independently", () => {
  const solutions: number[][] = [];
  for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) for (let c = 1; c <= 9; c++) {
    if (new Set([a,b,c]).size !== 3) continue;
    const addends = [`${a}${b}${a}`, `${b}${c}${c}`, `${c}${a}`].map(Number);
    if (addends.reduce((sum, value) => sum + value, 0) === carryTarget) solutions.push([a,b,c]);
  }
  expect(solutions).toEqual([[3,7,6]]);
  expect(carryColumns.map(({ incoming, outgoing, digit }) => [incoming, outgoing, digit])).toEqual([[0,1,2],[1,2,0],[2,1,2]]);
});

it("finds a single four-operation arrangement up to commutative order", () => {
  const digits = [1,2,3,4,5,6,7,8];
  const pairs = digits.flatMap(first => digits.filter(second => second !== first).map(second => [first, second]));
  const solutions = [];
  for (const [a,b] of pairs.filter(([x,y]) => x < y && x*y === 14)) {
    for (const [c,d] of pairs.filter(([x,y]) => x === 3*y)) {
      for (const [e,f] of pairs.filter(([x,y]) => x < y && x+y === 11)) {
        for (const [g,h] of pairs.filter(([x,y]) => x-y === 4)) {
          if (new Set([a,b,c,d,e,f,g,h]).size === 8) solutions.push([[a,b],[c,d],[e,f],[g,h]]);
        }
      }
    }
  }
  expect(solutions).toEqual([[[2,7],[3,1],[5,6],[8,4]]]);
  expect(operationRows.map(row => row.solution)).toEqual(solutions[0]);
});

const placements = [
  [2023, 1, 25, "E", ["detail-194"]],
  [2023, 2, 25, "B", ["detail-204"]],
  [2023, 3, 25, "A", ["topic-tyt-mat-uslu-sayilar-kaynak-039"]],
  [2023, 4, 25, "A", ["topic-tyt-mat-asal-kaynak-032"]],
  [2024, 1, 26, "D", ["detail-199"]],
  [2024, 2, 26, "C", ["topic-tyt-mat-dogrusal-denklemler-kaynak-036", "detail-208"]],
  [2024, 3, 26, "E", ["topic-tyt-mat-faktoriyel-kaynak-033"]],
  [2024, 4, 26, "D", ["topic-tyt-mat-asal-kaynak-032"]],
  [2025, 1, 26, "C", ["detail-194"]],
] as const;

it.each(placements)("keeps AYT %s question %s attached to the verified page and shared skill", (y,q,physicalPage,a,topics) => {
  const matches = osymRows.filter(row => row.y === y && row.e === "AYT" && row.test === "Matematik" && row.q === q);
  expect(matches).toHaveLength(1);
  expect(matches[0]).toMatchObject({ a, physicalPage, subject: "ayt-matematik", topic: null, topic2: null, sharedTytTopics: topics });
  for (const topic of topics) {
    expect(topicPatternSummary(osymRows, topic, "AYT")?.matches).toContain(matches[0]);
    expect(topicPatternSummary(osymRows, topic, "TYT")?.matches ?? []).not.toContain(matches[0]);
    expect(rowsForTopic(osymRows, topic)).not.toContain(matches[0]);
  }
});
