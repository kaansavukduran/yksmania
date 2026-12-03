import { expect, it } from "vitest";
import { stackSizes, stackWithOneHidden, visibleRadii } from "../src/learning/concentricStack";
import { osymRows } from "../src/learning/osym";

function permutations<T>(items: readonly T[]): T[][] {
  if (items.length === 0) return [[]];
  return items.flatMap((value, index) => permutations(items.filter((_, other) => index !== other))
    .map(rest => [value, ...rest]));
}

it("matches the small and large radius pair method to an exhaustive stack count", () => {
  const expected = permutations(stackSizes).filter(order => visibleRadii(order).length === stackSizes.length - 1);
  const actual = stackSizes.flatMap((_, hidden) => stackSizes
    .map((_, cover) => cover).filter(cover => cover > hidden)
    .map(cover => stackWithOneHidden(hidden, cover)));
  expect(actual).toHaveLength(10);
  expect(new Set(actual.map(order => order.join(",")))).toEqual(new Set(expected.map(order => order.join(","))));
  expect(visibleRadii(stackWithOneHidden(1, 4))).toEqual([2, 6, 8, 10]);
});

it("preserves the answer keys and physical page for five 2024 common lesson records", () => {
  const expected = [
    [8, 27, "A", ["detail-223"]],
    [9, 28, "B", ["detail-224", "detail-222"]],
    [14, 29, "C", ["topic-tyt-mat-permutasyon-kaynak-032"]],
    [15, 29, "B", ["topic-tyt-mat-olasilik-kaynak-036"]],
    [16, 29, "E", ["topic-tyt-mat-binom-kaynak-035"]],
  ] as const;
  const math = osymRows.filter(({ y, e, test }) => y === 2024 && e === "AYT" && test === "Matematik");
  for (const [q, physicalPage, a, sharedTytTopics] of expected) {
    expect(math.find(row => row.q === q)).toMatchObject({ physicalPage, a, sharedTytTopics });
  }
});
