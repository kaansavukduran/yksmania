import { expect, test } from "@playwright/test";
import { physiologyStudySheetFigures } from "../../src/learning/physiologyStudySheetFigures";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { verifyQuickSheetFigure } from "./helpers/quickSheetFigure";

const batches = [
  physiologyStudySheetFigures.slice(0, 10),
  physiologyStudySheetFigures.slice(10, 20),
  physiologyStudySheetFigures.slice(20, 30),
  physiologyStudySheetFigures.slice(30),
];
for (const [batch, rows] of batches.entries()) {
  test(`opens human physiology quick-sheet figures ${batch + 1} at high text scale offline`, async ({ page, context }, info) => {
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
