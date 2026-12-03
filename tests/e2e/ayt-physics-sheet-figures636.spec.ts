import { expect, test } from "@playwright/test";
import { aytPhysicsStudySheetFigures } from "../../src/learning/aytPhysicsStudySheetFigures";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { verifyQuickSheetFigure } from "./helpers/quickSheetFigure";
import { svgLayoutAudit } from "./helpers/svgAudit";

const batches = [
  aytPhysicsStudySheetFigures.slice(0, 9),
  aytPhysicsStudySheetFigures.slice(9, 18),
  aytPhysicsStudySheetFigures.slice(18, 27),
  aytPhysicsStudySheetFigures.slice(27),
];
for (const [index, rows] of batches.entries()) {
  test(`opens the AYT physics sheet figures ${index + 1} at high text scale offline`, async ({ page, context }, info) => {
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
    if (rows.some(([topic]) => topic === "detail-371")) {
      await page.goto("./#/cheatsheets?topic=detail-371");
      const selector = '[data-section-figure="Moment kolu çubuğun boyu değildir"]';
      const arm = page.locator(`.cheat-section ${selector}`);
      const angle = arm.getByRole("slider");
      await angle.press("Home");
      for (let degree = 0; degree <= 180; degree += 15) {
        await expect(angle).toHaveValue(String(degree));
        expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues, `${degree}°`).toEqual([]);
        if (degree < 180) await angle.press("ArrowRight");
      }
    }
    if (rows.some(([topic]) => topic === "detail-395")) {
      await page.goto("./#/cheatsheets?topic=detail-395");
      const selector = '[data-section-figure="E, B ve ilerleme doğrultusunu kur"]';
      const wave = page.locator(`.cheat-section ${selector}`);
      const phase = wave.getByRole("slider");
      await phase.press("Home");
      for (let i = 0; i < 6; i++) await phase.press("ArrowRight");
      await expect(wave.locator(".sf-readout")).toContainText("anlık enerji akısı sıfır");
      expect((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
      await phase.press("ArrowRight");
      await expect(wave.locator(".sf-readout")).toContainText("anlık enerji akısı +x yönündedir");
    }
    expect(learning(await storage(page))).toEqual(initial);
  });
}
