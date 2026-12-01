import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

const title = "Galvanik pilde kutuplar ve dış devre";
const exampleTitle = "Köprüdeki iyon ihtiyacını say";
const lesson = "elektrokimyasal-piller";

it("keeps the wire arrows separate from the two signed ion paths into their respective beakers", () => {
  const figure = sectionFigures[lesson][title];
  const bridge = figure.draw(0, 2);
  const arrows = bridge.els.filter((element) => element.k === "vec");
  expect(figure.draw(0, 0).els.filter((element) => element.k === "vec")).toHaveLength(0);
  expect(figure.draw(0, 1).els.filter((element) => element.k === "vec")).toHaveLength(2);
  expect(arrows).toHaveLength(4);
  expect(arrows.filter((element) => element.tone === "warn").every((element) => element.b[0] > element.a[0] && element.a[1] > 3.6)).toBe(true);
  for (const [tone, minimum, maximum] of [["b", 0, 2.2], ["c", 4, 6.2]] as const) {
    const arrow = arrows.find((element) => element.tone === tone);
    expect(arrow?.b[0]).toBeGreaterThan(minimum);
    expect(arrow?.b[0]).toBeLessThan(maximum);
    expect(arrow?.a[1]).toBeGreaterThan(2.2);
    expect(arrow?.b[1]).toBeLessThan(1.4);
  }
  expect(bridge.readout?.[0]).toContain("NO₃⁻ soldaki Zn anot kabına, K⁺ sağdaki Cu katot kabına gider");
});

it("links the same bridge model from the lesson, cheat sheet and corresponding worked step", () => {
  const guide = studyGuide(lesson);
  const sheet = studyCheatSheet("detail-440");
  expect(guide?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
  expect(sheet?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
  expect(guide?.examples.find((example) => example.title === exampleTitle)?.steps[2]?.figureTitle).toBe(title);
  expect(sheet?.examples.find((example) => example.title === exampleTitle)?.stepFigures?.[2]).toBe(title);
});
