import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { aboCross } from "../src/learning/forge012Biology";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("teaches codominance with the four ABO cross outcomes before retaining extension examples", () => {
  const lesson = "mendelden-sapmalar";
  const guide = studyGuide(lesson)!;
  expect(lessonGuides.get(lesson)?.examples[0].title).toBe("Pembe çiçek");
  const sheet = studyCheatSheet("detail-27")!;
  const first = guide.examples[0];
  expect(first.title).toBe("AB kan grubunda iki antijeni bul");
  expect(sheet.examples[0].title).toBe(first.title);
  expect(aboCross("AO", "BO")).toEqual({
    cells: ["AB", "AO", "BO", "OO"],
    probabilities: { A: 0.25, B: 0.25, AB: 0.25, O: 0.25 },
  });
  const figureTitles = first.steps.map(({ figureTitle }) => figureTitle!);
  expect(sheet.examples[0].stepFigures).toEqual(figureTitles);
  for (const title of figureTitles) {
    expect(sectionFigures[lesson][title]).toBe(sectionFigures["kan-gruplari"][title]);
  }
  for (const source of [guide, sheet]) {
    expect(source.examples.find(({ title }) => title === "Pembe çiçek")?.scopeNote).toMatch(/^Ek pratik\. Eksik baskınlık/);
    expect(source.examples.some(({ title }) => title === "İki antijen")).toBe(true);
  }
});
