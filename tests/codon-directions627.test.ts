import { expect, it } from "vitest";
import { academyEpisodeForLesson } from "../src/learning/academyEpisodes";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { codonDirectionsFigure, codonDirectionsTitle } from "../src/learning/sectionFigures/codonDirections";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

const lesson = "ayt-kodon-antikodon";

it("matches bases column by column in antiparallel strands and reverses the same anticodon", () => {
  const [aligned, rewritten, stop] = [0, 1, 2].map(step => codonDirectionsFigure.draw(0, step));
  const letters = (elements: typeof aligned.els) => elements.flatMap(el => el.k === "text" && /^[ACGU]$/.test(el.s) ? [el.s] : []);
  expect(letters(aligned.els)).toEqual(["A", "U", "G", "U", "A", "C"]);
  expect(aligned.els.filter(el => el.k === "seg")).toHaveLength(3);
  const directions = aligned.els.flatMap(el => el.k === "vec" ? [Math.sign(el.b[0] - el.a[0])] : []);
  expect(directions).toEqual([1, -1]);
  expect(letters(rewritten.els)).toEqual(["C", "A", "U"]);
  expect(rewritten.els.filter(el => el.k === "seg")).toEqual([]);
  expect(letters(stop.els)).toEqual(["U", "G", "A"]);
  expect(stop.els.filter(el => el.k === "seg")).toEqual([]);
  expect(stop.readout?.join(" ")).toContain("Salıverme faktörü");
});

it("attaches the same figure to the lesson, existing example, quick sheet and related story activity", () => {
  const guide = studyGuide(lesson)!;
  const sheet = studyCheatSheet("detail-331")!;
  const section = "Antikodon karşılıklı ve antiparaleldir";
  const example = "Antikodonu iki yönde yaz";
  expect(guide.sections.find(entry => entry.title === section)?.figureTitle).toBe(codonDirectionsTitle);
  expect(guide.examples.find(entry => entry.title === example)?.steps[1].figureTitle).toBe(codonDirectionsTitle);
  expect(sheet.sections.find(entry => entry.title === section)?.figureTitle).toBe(codonDirectionsTitle);
  expect(sheet.examples.find(entry => entry.title === example)?.stepFigures?.[1]).toBe(codonDirectionsTitle);
  expect(academyEpisodeForLesson(lesson)?.relatedActivity?.figureTitle).toBe(codonDirectionsTitle);
  expect(sectionFigures[lesson][codonDirectionsTitle]).toBe(codonDirectionsFigure);
});
