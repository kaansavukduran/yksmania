import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { communityInteractionRows, communityInteractionTitle } from "../src/learning/communityInteractionsEvidence";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps all six relationship rows and each response in its original column", () => {
  const frame = sectionFigures["ekoloji-komunite"][communityInteractionTitle].draw(0, 0);
  expect(frame.readout?.[0]).toContain("Amensalizm 0/−");
  expect(frame.readout?.[0]).toContain("Avcılık +/− · Parazitlik +/−");
  for (const [index, [name, first, second]] of communityInteractionRows.entries()) {
    const labels = frame.els.flatMap(item => item.k === "text" && item.p[1] === -(73 + 46 * index) ? [item.s] : []);
    expect(labels).toEqual([name, first, second]);
  }
});

it("offers the complete interaction table in both readers", () => {
  for (const reader of [studyGuide("ekoloji-komunite"), studyCheatSheet("detail-326")]) {
    const section = reader?.sections.find(item => item.title === communityInteractionTitle);
    expect(section?.table?.rowHeaders).toBe(true);
    expect(section?.table?.rows).toEqual(communityInteractionRows);
  }
});
