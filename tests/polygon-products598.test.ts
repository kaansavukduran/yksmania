import { expect, it } from "vitest";
import { consecutivePolygonProducts } from "../src/learning/polygonProducts";
import { osymRows } from "../src/learning/osym";
import { rowsWithoutTopic } from "../src/domain/osymPatterns";

it("finds the remaining factors by independently dividing the full products", () => {
  const product = (values: readonly number[]) => values.reduce((total, value) => total * value, 1);
  for (let label = 1; label <= 7; label++) {
    const { numerator, denominator, ends, quotient } = consecutivePolygonProducts(label);
    expect(numerator).toHaveLength(8);
    expect(denominator).toHaveLength(6);
    expect(product(numerator) / product(denominator)).toBe(quotient);
    expect(ends).toEqual([label + 1, label + 8]);
  }
  expect(consecutivePolygonProducts(7).quotient).toBe(4 * 5 * 6);
});

it("retains all thirteen 2020 answer and page pairs when linking the last indexed AYT Maths records", () => {
  const expected = [[1, 25, "B"], [2, 25, "B"], [3, 25, "E"], [4, 25, "D"], [5, 26, "D"], [6, 26, "B"], [7, 26, "D"], [8, 26, "A"], [9, 26, "E"], [12, 27, "B"], [17, 29, "E"], [25, 31, "D"], [26, 31, "D"]] as const;
  const math = osymRows.filter(({ y, e, test }) => y === 2020 && e === "AYT" && test === "Matematik");
  for (const [q, physicalPage, a] of expected) {
    const record = math.find(row => row.q === q);
    expect(record).toMatchObject({ physicalPage, a });
    expect(record?.sharedTytTopics?.length).toBeGreaterThan(0);
  }
  expect(rowsWithoutTopic(osymRows, "ayt-matematik")).toEqual([]);
});
