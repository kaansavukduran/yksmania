import { it, expect } from "vitest";
import { officialBooklets, pastExamReferences, pastExamReferencesForTopic } from "../src/domain/pastExams";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { plateDropLessonId, plateDropReference, plateDropRelativeForces, plateDropSourceUrl, plateDropTitle } from "../src/learning/plateDropEvidence";
import { sectionFigureDefinition } from "../src/learning/sectionFigures/registry";

it("separates unchanged initial velocity from acceleration after a voltage change", () => {
  expect(plateDropRelativeForces(0.5)).toEqual({ electric: 0.5, weight: -1, net: -0.5 });
  expect(plateDropRelativeForces(1)).toEqual({ electric: 1, weight: -1, net: 0 });
  expect(plateDropRelativeForces(1.5)).toEqual({ electric: 1.5, weight: -1, net: 0.5 });
  const figure = sectionFigureDefinition(plateDropLessonId, plateDropTitle)!;
  expect(figure.draw(0.5, 0).readout?.[0]).toContain("ivme aşağı");
  expect(figure.draw(1, 0).readout?.[0]).toContain("ivme sıfır");
  expect(figure.draw(1.5, 0).readout).toEqual([
    "Yukarıyı artı al: Fₑ = 1,5 mg. Net kuvvet = 0,5 mg, ivme yukarı.",
    "Gerilim değiştiğinde hız ilk anda hâlâ aşağıdır.",
  ]);
});

it("uses the same lesson and sheet model and opens the verified official booklet page", () => {
  expect(studyGuide(plateDropLessonId)?.sections.find(section => section.title === plateDropTitle)?.figureTitle).toBe(plateDropTitle);
  expect(studyCheatSheet("detail-378")?.sections.find(section => section.title === plateDropTitle)?.figureTitle).toBe(plateDropTitle);
  expect(studyGuide(plateDropLessonId)?.examples.find(example => example.title === "Damla aşağı giderken alanı artır")?.steps[1].figureTitle).toBe(plateDropTitle);
  const booklet = officialBooklets.find(item => item.id === plateDropReference.bookletId)!;
  expect(`${booklet.url}#page=${plateDropReference.page}`).toBe(plateDropSourceUrl);
  expect(pastExamReferences.filter(({ id }) => id === plateDropReference.id)).toEqual([plateDropReference]);
  expect(pastExamReferencesForTopic("detail-378").filter(item => item.id === plateDropReference.id)).toEqual([plateDropReference]);
  expect(osymRows.filter(row => row.y === 2026 && row.e === "AYT" && row.test === "Fen Bilimleri" && row.q === 5))
    .toMatchObject([{ topic: "detail-378", physicalPage: 40, a: "C" }]);
});
