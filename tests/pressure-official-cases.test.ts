import { expect, it } from "vitest";
import { officialBooklets, pastExamReferencesForTopic } from "../src/domain/pastExams";
import { examTeachingCases } from "../src/learning/pastExamCases";
import { cartPressureReference, pipePressureReference, teachingCartPressure, teachingPipePressure } from "../src/learning/pressureOfficialCases";

it("attaches two independently verified pages, answer keys and original examples to Basınç", () => {
  const related = pastExamReferencesForTopic("detail-125");
  const records = [
    [cartPressureReference, "D", "c9220ca9ffdee89ba220bf3cdd3f34ce02f8c0e2b1a3a20b42d7ff810f73d95b", ["geometry", "geometry", "geometry", "geometry"]],
    [pipePressureReference, "E", "52dcd45bdcc11b9ce170f473b1a9a73a7fbe3c025cba74cbd5a3ccb99a1384cf", ["geometry", "geometry", "table"]],
  ] as const;
  for (const [ref, answer, sha256, visualRoles] of records) {
    expect(related).toContain(ref);
    expect([ref.question, ref.page, ref.answerPage, ref.answer]).toEqual([3, 38, 45, answer]);
    expect(officialBooklets.find(({ id }) => id === ref.bookletId)?.sha256).toBe(sha256);
    const teaching = examTeachingCases[ref.id];
    expect(teaching.illustrations?.figures.map(({ kind }) => kind)).toEqual(visualRoles);
    expect(teaching.illustrations?.steps).toHaveLength(3);
    expect(teaching.hint?.figure.alt).not.toMatch(/6000|0,6|I ve II|Satır III|40 kPa/);
  }
});

it("derives load per contact area, speed and pressure difference from the given values", () => {
  expect(teachingCartPressure(900, 300)).toBeCloseTo(40000);
  expect(teachingCartPressure(900, 450)).toBeCloseTo(26666.6667, 3);
  expect(teachingCartPressure(450, 300)).toBeCloseTo(25000);
  expect(teachingPipePressure(2)).toEqual({ narrowSpeed: 4, pressureDifference: 6000, jetDifference: 0.6 });
});
