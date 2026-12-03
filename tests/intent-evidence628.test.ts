import { expect, it } from "vitest";
import { academyEpisodeForLesson } from "../src/learning/academyEpisodes";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { intentEvidenceFigure, intentEvidenceTable, intentEvidenceTitle } from "../src/learning/intentEvidence";

const lesson = "islam-ve-ibadet";
const section = "Niyet, ihlas ve riya";
const example = "Eksik niyet verisi sonradan gelirse";

it("holds the observable action fixed while changing only the evidence about intent", () => {
  const displayed = [0, 1].map(step => intentEvidenceFigure.draw(0, step));
  const rows = displayed.map(state => state.els.flatMap(el => el.k === "text" ? [el.s] : []));
  const expected = intentEvidenceTable.rows;
  expect(expected[0][0]).toBe(expected[1][0]);
  expect(expected[0].slice(1)).not.toEqual(expected[1].slice(1));
  for (const [index, row] of expected.entries()) expect(rows[index]).toEqual(expect.arrayContaining(row));
  expect(displayed[0].readout?.[1]).toContain("bilgi vermez");
  expect(displayed[1].readout?.[1]).toContain("bu beyanı kullanabilirsin");
});

it("keeps the original section diagram and binds the new comparison to its example and the story", () => {
  const guide = studyGuide(lesson)!;
  const sheet = studyCheatSheet("detail-79")!;
  expect(guide.sections.find(item => item.title === section)).toMatchObject({ figureTitle: section, table: intentEvidenceTable });
  expect(sheet.sections.find(item => item.title === section)).toMatchObject({ figureTitle: section, table: intentEvidenceTable });
  expect(guide.sections.find(item => item.title === intentEvidenceTitle)?.figureTitle).toBe(intentEvidenceTitle);
  expect(sheet.sections.find(item => item.title === intentEvidenceTitle)?.figureTitle).toBe(intentEvidenceTitle);
  expect(guide.examples.find(item => item.title === example)?.steps[1].figureTitle).toBe(intentEvidenceTitle);
  expect(sheet.examples.find(item => item.title === example)?.stepFigures?.[1]).toBe(intentEvidenceTitle);
  expect(academyEpisodeForLesson(lesson)?.relatedActivity?.figureTitle).toBe(intentEvidenceTitle);
});
