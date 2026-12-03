import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { prismHeights, steppedPrism } from "../src/learning/steppedPrism";

it("conserves the same volume while the outside faces change", () => {
  for (const height of prismHeights) {
    for (let length = 10; length <= 16; length += 2) {
      const model = steppedPrism(length, height);
      expect(2 * model.thin).toBe(model.thick);
      expect(model.thick + model.thin).toBe(height);
      expect(model.joinedVolume).toBe(model.originalVolume);
      expect(model.joinedLength).toBe(1.5 * length);
    }
  }
  expect(steppedPrism(12, 9)).toMatchObject({ joinedArea: 696, joinedVolume: 1080 });
  expect(steppedPrism(10, 6, 8)).toMatchObject({ joinedLength: 15, thick: 4, joinedArea: 424, joinedVolume: 480 });
});

it("keeps every 2021 and 2022 AYT Geometry row anchored to its real page and a study topic", () => {
  for (const [year, key, pages] of [
    [2021, "DDBBACADB", [34, 34, 35, 35, 35, 36, 36, 36, 36]],
    [2022, "BADCEBCED", [34, 34, 35, 35, 35, 36, 36, 36, 37]],
  ] as const) {
    const rows = osymRows.filter(row => row.y === year && row.e === "AYT" && row.subject === "ayt-geometri");
    expect(rows.map(row => row.a).join("")).toBe(key);
    expect(rows.map(row => row.physicalPage)).toEqual(pages);
    expect(rows.every(row => row.topic || row.topic2 || row.sharedTytTopics?.length)).toBe(true);
  }
});
