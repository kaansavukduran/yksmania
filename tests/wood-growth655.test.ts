import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { peridermTitle, woodGrowthTitle } from "../src/learning/woodGrowthEvidence";
import { peridermFigure, woodGrowthFigure } from "../src/learning/sectionFigures/woodGrowthEvidenceFigures";

it("shows separate growth boundaries and opposite periderm directions", () => {
  expect(woodGrowthFigure.draw(0, 0).readout?.[0]).toMatch(/birincil ksilem.*birincil floem/);
  expect(woodGrowthFigure.draw(0, 1).readout?.[0]).toMatch(/içe ikincil ksilem, dışa ikincil floem/);
  expect(woodGrowthFigure.draw(0, 2).readout?.[0]).toContain("daha dışta");
  for (const [step, sign] of [1, -1].entries()) {
    const arrow = peridermFigure.draw(0, step).els.find((element) => element.k === "vec");
    expect(arrow?.k === "vec" && Math.sign(arrow.b[0] - arrow.a[0])).toBe(sign);
  }
});

it("preserves existing wood figures and connects the new ones in both readings", () => {
  for (const content of [studyGuide("ayt-meristem-doku"), studyCheatSheet("detail-342")]) {
    for (const title of [woodGrowthTitle, peridermTitle, "Damar kambiyumunun iki yanı", "Odun ve kabuk aynı sınır değildir"]) {
      expect(content?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
    }
  }
});
