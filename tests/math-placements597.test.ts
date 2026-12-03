import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { seatPairCount, seatRelation } from "../src/learning/oppositeSeats";
import { multipleMembership, primeRegionValues } from "../src/learning/primeRegions";

it("classifies full and partial prime intersections by divisibility", () => {
  expect(primeRegionValues.map(multipleMembership)).toEqual(["AB", "AB", "AC", "AC", "ABC", "A", "B", ""]);
});

it("keeps the adjacent, opposite and allowed seat pairs disjoint", () => {
  for (const columns of [2, 3, 4, 5]) {
    const totals = { "Yan yana": 0, "Karşı karşıya": 0, Uygun: 0 };
    for (let first = 0; first < columns * 2; first++) {
      for (let second = first + 1; second < columns * 2; second++) {
        totals[seatRelation(first, second, columns)]++;
      }
    }
    expect(seatPairCount(columns)).toMatchObject({
      adjacent: totals["Yan yana"], opposite: totals["Karşı karşıya"], allowed: totals.Uygun,
    });
  }
  expect(seatPairCount(4).seatings).toBe(25_920);
});

it("binds the nine 2019 records to their verified physical pages and common lessons", () => {
  const expected = [
    [2, 26, "E", ["detail-194"]],
    [3, 26, "D", ["detail-200", "detail-199"]],
    [4, 26, "E", ["detail-222", "detail-197"]],
    [5, 27, "A", ["detail-199"]],
    [6, 27, "B", ["detail-224"]],
    [11, 28, "B", ["detail-205"]],
    [18, 30, "E", ["detail-222"]],
    [19, 30, "B", ["topic-tyt-mat-permutasyon-kaynak-032"]],
    [20, 30, "A", ["topic-tyt-mat-olasilik-kaynak-036"]],
  ] as const;
  const math = osymRows.filter(({ e, y, test }) => y === 2019 && e === "AYT" && test === "Matematik");
  for (const [q, physicalPage, a, sharedTytTopics] of expected) {
    expect(math.find(row => row.q === q)).toMatchObject({ physicalPage, a, sharedTytTopics });
  }
});
