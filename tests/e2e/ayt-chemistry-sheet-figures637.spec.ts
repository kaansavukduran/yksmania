import { expect, test } from "@playwright/test";
import { aytChemistryStudySheetFigures } from "../../src/learning/aytChemistryStudySheetFigures";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { verifyQuickSheetFigure } from "./helpers/quickSheetFigure";

const batches = [
  aytChemistryStudySheetFigures.slice(0, 9),
  aytChemistryStudySheetFigures.slice(9, 18),
  aytChemistryStudySheetFigures.slice(18, 27),
  aytChemistryStudySheetFigures.slice(27, 36),
  aytChemistryStudySheetFigures.slice(36),
];
for (const [index, rows] of batches.entries()) {
  test(`opens the AYT chemistry sheet figures ${index + 1} at high text scale offline`, async ({ page, context }, info) => {
    test.setTimeout(120000);
    await page.setViewportSize({ width: 320, height: 840 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await prepare(page, true);
    await context.setOffline(true);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const initial = learning(await storage(page));
    for (const [topic, _lesson, title] of rows) {
      await test.step(title, () => verifyQuickSheetFigure(page, topic, title, info.outputPath(`${topic}.png`)));
    }
    expect(learning(await storage(page))).toEqual(initial);
  });
}
