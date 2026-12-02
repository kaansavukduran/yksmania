import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { corridorRoomSumsExampleTitle, corridorRoomSumsTitle, corridorStop } from "../src/learning/corridorRoomSums";
import { osymRows } from "../src/learning/osym";

it("counts only rooms between the current position and its own exit", () => {
  expect(Array.from({ length: 6 }, (_, i) => corridorStop(i)).map(({ room, passed, total }) => [room, passed, total]))
    .toEqual([[3, [], 0], [1, [3], 3], [6, [3, 1], 4], [5, [], 0], [4, [5], 5], [2, [5, 4], 9]]);
  expect(corridorStop(2).room + corridorStop(5).room).toBe(8);
  expect(studyCheatSheet("detail-210")?.examples.find(({ title }) => title === corridorRoomSumsExampleTitle)?.stepFigures)
    .toContain(corridorRoomSumsTitle);
  expect(osymRows.find(({ y, e, test, q }) => y === 2026 && e === "TYT" && test === "Temel Matematik" && q === 28))
    .toMatchObject({ a: "B", physicalPage: 33, topic: "detail-210", form: "şekil" });
});
