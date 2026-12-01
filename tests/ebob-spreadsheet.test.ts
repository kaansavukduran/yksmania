import { describe, expect, it } from "vitest";
import { builtInCheatSheets, studyCheatSheet } from "../src/learning/cheatsheetContent";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

const lesson = "tyt-mat-ebob-ekok-kaynak-034";
const topic = `topic-${lesson}`;
const title = "Elektronik tabloda EBOB ve EKOK";

describe("EBOB and EKOK spreadsheet", () => {
  it.each([
    ["ebob-ekok", "detail-201"],
    [lesson, topic],
  ])("appends one shared model and example to %s", (lesson, topic) => {
    const baseGuide = lessonGuides.get(lesson)!;
    const baseSheet = builtInCheatSheets.get(topic)!;
    const guide = studyGuide(lesson)!;
    const sheet = studyCheatSheet(topic)!;

    expect(guide.sections.slice(0, baseGuide.sections.length)).toEqual(baseGuide.sections);
    expect(guide.examples.slice(0, baseGuide.examples.length)).toEqual(baseGuide.examples);
    expect(sheet.sections.slice(0, baseSheet.sections.length)).toEqual(baseSheet.sections);
    expect(sheet.examples.slice(0, baseSheet.examples.length)).toEqual(baseSheet.examples);
    expect(guide.sections).toHaveLength(baseGuide.sections.length + 1);
    expect(guide.examples).toHaveLength(baseGuide.examples.length + 1);
    expect(sheet.sections).toHaveLength(baseSheet.sections.length + 1);
    expect(sheet.examples).toHaveLength(baseSheet.examples.length + 1);
    expect(guide.sections.at(-1)).toMatchObject({ title, figureTitle: title });
    expect(sheet.sections.at(-1)).toMatchObject({ title, figureTitle: title });
    expect(guide.examples.at(-1)?.steps[0].figureTitle).toBe(title);
    expect(sheet.examples.at(-1)?.stepFigures?.[0]).toBe(title);
    expect(sectionFigures[lesson][title]).toBe(sectionFigures["ebob-ekok"][title]);
  });

  it("uses Turkish Excel names with unchanged references and recalculated values", () => {
    const guide = studyGuide(lesson)!;
    const table = guide.sections.at(-1)?.table;
    expect(table?.layout).toBe("table");
    expect(table?.rows).toEqual([
      ["A2", "72", "84"],
      ["B2", "120", "126"],
      ["C2 · =OBEB(A2:B2)", "24", "42"],
      ["D2 · =OKEK(A2:B2)", "360", "252"],
    ]);
    expect(studyCheatSheet(topic)?.sections.at(-1)?.table).toEqual(table);

    const figure = sectionFigures[lesson][title];
    expect(figure.steps).toEqual(["72 ve 120", "84 ve 126"]);
    for (const [step, a, b, gcd, lcm] of [[0, 72, 120, 24, 360], [1, 84, 126, 42, 252]]) {
      const frame = figure.draw(0, step);
      const labels = frame.els.flatMap((element) => element.k === "text" ? [element.s] : []);
      expect(labels).toEqual(["A2", "B2", "C2", "D2", ...[a, b, gcd, lcm].map(String)]);
      expect(frame.readout?.slice(0, 2)).toEqual([
        `C2 · =OBEB(A2:B2) → ${gcd}`,
        `D2 · =OKEK(A2:B2) → ${lcm}`,
      ]);
      expect(a % gcd).toBe(0);
      expect(b % gcd).toBe(0);
      expect(gcd * lcm).toBe(a * b);
    }
  });
});
