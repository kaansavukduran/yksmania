import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { rolleCases, rolleConditionsTable, rolleConditionsTitle, rolleEndpoints } from "../src/learning/rolleConditions";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("tests all three conditions and the drawn tangent or missing endpoint", () => {
  expect(rolleCases.map(rolleEndpoints)).toEqual([[0, 0], [2, 2], [0, 4], [0, 0]]);
  expect(rolleConditionsTable.rows.map(([, ...conditions]) => conditions)).toEqual([
    ["Evet", "Evet", "Evet", "x = 2"],
    ["Evet", "Hayır", "Evet", "Bu örnekte yok"],
    ["Evet", "Evet", "Hayır", "Bu örnekte yok"],
    ["Hayır", "Evet", "Evet", "Bu örnekte yok"],
  ]);
  const graph = sectionFigures["ayt-turev-alma-kurallari"][rolleConditionsTitle];
  const tangent = graph.draw(0, 0).els.find((element) => element.k === "seg" && element.dash);
  expect(tangent).toMatchObject({ a: [1.25, 4], b: [2.75, 4] });
  const open = graph.draw(0, 3).els.find((element) => element.k === "pt" && element.hollow);
  expect(open).toMatchObject({ p: [4, 4] });
  expect(rolleCases[0].f(2 - 0.001)).toBeCloseTo(rolleCases[0].f(2 + 0.001), 12);
  expect((rolleCases[1].f(2) - rolleCases[1].f(1)) / (2 - 1)).toBe(-1);
  expect((rolleCases[1].f(3) - rolleCases[1].f(2)) / (3 - 2)).toBe(1);
  expect(studyCheatSheet("detail-475")?.examples.at(-1)?.stepFigures?.[0]).toBe(rolleConditionsTitle);
});
