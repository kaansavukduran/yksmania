import { expect, test } from "@playwright/test";
import { aytBiologyStudySheetFigures } from "../../src/learning/aytBiologyStudySheetFigures";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { verifyQuickSheetFigure } from "./helpers/quickSheetFigure";

const batches = [
  aytBiologyStudySheetFigures.slice(0, 8),
  aytBiologyStudySheetFigures.slice(8, 16),
  aytBiologyStudySheetFigures.slice(16),
];
for (const [index, rows] of batches.entries()) {
  test(`opens the remaining AYT biology sheet figures ${index + 1} at high text scale offline`, async ({ page, context }, info) => {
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
    if (rows.some(([topic]) => topic === "detail-333")) {
      await page.goto("./#/cheatsheets?topic=detail-333");
      const chart = page.locator(".cheat-section [data-section-figure=\"PCR hedef DNA'yı çoğaltır\"]");
      const slider = chart.getByRole("slider");
      await slider.press("Home");
      await expect(chart.locator(".sf-readout")).toContainText("1 kopya");
      await slider.press("End");
      await expect(chart.locator(".sf-readout")).toContainText("1.024 kopya");
    }
    expect(learning(await storage(page))).toEqual(initial);
  });
}
