import { expect, it } from "vitest";
import { hangingChord, hangingChordFigure } from "../src/learning/sectionFigures/hangingChord";
import { hangingChordTitle } from "../src/learning/hangingChordTeaching";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it.each([
  [4, 20, 16], [6, 15, 9], [8, 13, 5], [10, 12.2, 2.2], [12, 12, 0],
])("keeps both suspension views at one scale when the plate drops %i cm", (drop, radius, distance) => {
  const value = hangingChord(drop);
  expect(value.radius).toBeCloseTo(radius);
  expect(value.centerToChord).toBeCloseTo(distance);
  expect(value.halfChord ** 2 + distance ** 2).toBeCloseTo(radius ** 2);
  const comparison = hangingChordFigure.draw(drop, 0, 0);
  const discs = comparison.els.filter((el) => el.k === "circle");
  expect(discs).toHaveLength(2);
  expect(discs[0].r).toBeCloseTo(discs[1].r);
  expect(discs[0].c[1] - discs[1].c[1]).toBeCloseTo((drop / radius) * discs[0].r);
  expect(comparison.readout?.join(" ")).not.toContain("Pisagor");
  const solved = hangingChordFigure.draw(drop, 1, 0);
  expect(solved.readout?.join(" ")).toContain("Pisagor");
  expect(solved.readout?.join(" ")).toContain(`r − ${drop}`);
});

it("links the separate quick sheet to the exact same visual", () => {
  const sheet = studyCheatSheet("topic-tyt-geo-cember-aci-040");
  expect(sheet?.sections).toContainEqual(expect.objectContaining({
    title: "Askı yüksekliğinden yarıçap",
    figureTitle: hangingChordTitle,
  }));
});
