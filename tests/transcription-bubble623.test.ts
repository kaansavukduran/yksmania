import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import type { El } from "../src/learning/sectionFigures/figureKit";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

const lesson = "ayt-protein-sentezi";
const title = "RNA polimerazın yönlü çalışması";
const example = "Açılan DNA bölgesini takip et";

it("moves the parted DNA region and the growing 3′ end while retaining the 5′ end", () => {
  const diagram = sectionFigures[lesson][title];
  expect(diagram.steps).toEqual(["Başlangıç", "Uzama", "Daha ileri"]);
  const observations = [0, 1, 2].map(index => {
    const { els } = diagram.draw(0, index);
    const rails = els.filter((element): element is Extract<El, { k: "poly" }> =>
      element.k === "poly" && element.open === true && element.bold === true);
    expect(rails).toHaveLength(2);
    const [coding, template] = rails;
    expect(coding.ps[0][1]).toBe(0.45);
    expect(template.ps[0][1]).toBe(-0.45);
    expect(coding.ps[2][1] - template.ps[2][1]).toBe(2.3);
    const product = els.find(element => element.k === "seg" && element.tone === "a" && element.bold);
    if (product?.k !== "seg") throw new Error("RNA chain missing from diagram");
    const paired = els.filter(element => element.k === "seg" && element.tone === "muted" && element.thin);
    expect(paired.every(line => line.k === "seg" &&
      (line.a[0] < coding.ps[1][0] || line.a[0] > coding.ps[4][0]))).toBe(true);
    return [coding.ps[1][0], product.a[0], product.b[0]];
  });
  expect(observations.map(([, start]) => start)).toEqual([0.5, 0.5, 0.5]);
  expect(observations[1][0]).toBeGreaterThan(observations[0][0]);
  expect(observations[2][0]).toBeGreaterThan(observations[1][0]);
  expect(observations[1][2]).toBeGreaterThan(observations[0][2]);
  expect(observations[2][2]).toBeGreaterThan(observations[1][2]);
});

it("uses the same section figure and worked example in the lesson and separate sheet", () => {
  const guide = studyGuide(lesson)!;
  const sheet = studyCheatSheet("detail-332")!;
  expect(guide.sections.find(section => section.title === title)?.figureTitle).toBe(title);
  expect(sheet.sections.find(section => section.title === title)?.figureTitle).toBe(title);
  expect(guide.examples.find(item => item.title === example)?.steps.map(step => step.figureTitle)).toEqual([title, title]);
  expect(sheet.examples.find(item => item.title === example)?.stepFigures).toEqual([title, title]);
});
