import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { rowsForTopic } from "../src/domain/osymPatterns";

const prism = "topic-tyt-geo-dik-prizmalar-032";
const cylinder = "topic-tyt-geo-silindir-koni-kure-040";

const checked = [
  [2018, 39, 33, "C", prism, false],
  [2018, 40, 33, "B", cylinder, false],
  [2019, 39, 34, "B", prism, true],
  [2019, 40, 34, "C", prism, false],
  [2020, 39, 35, "A", prism, true],
  [2020, 40, 35, "E", prism, false],
  [2021, 39, 37, "A", prism, true],
  [2021, 40, 37, "B", prism, false],
  [2022, 38, 36, "C", prism, true],
  [2022, 39, 36, "E", cylinder, true],
  [2023, 39, 34, "D", prism, false],
  [2023, 40, 34, "D", prism, true],
  [2024, 39, 36, "B", prism, true],
  [2024, 40, 36, "C", prism, false],
  [2025, 39, 35, "D", prism, true],
  [2025, 40, 35, "B", prism, false],
  [2026, 39, 36, "B", prism, true],
  [2026, 40, 36, "B", prism, false],
] as const;

it("uses the physical booklet page, published key and visible figure status for each added solid-geometry question", () => {
  for (const [year, number, page, key, topic, shownInBooklet] of checked) {
    const row = osymRows.find((r) => r.e === "TYT" && r.subject === "tyt-geometri" && r.y === year && r.q === number);
    expect(row?.physicalPage).toBe(page);
    expect(row?.a).toBe(key);
    expect(row?.topic).toBe(topic);
    expect(row?.form === "şekil").toBe(shownInBooklet);
    expect(rowsForTopic(osymRows, topic)).toContain(row);
  }
});
