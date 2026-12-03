import { expect, test } from "@playwright/test";
import { socialStudySheetFigures } from "../../src/learning/socialStudySheetFigures";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const batches = [socialStudySheetFigures.slice(0, 8), socialStudySheetFigures.slice(8, 17), socialStudySheetFigures.slice(17)];
for (const [batch, rows] of batches.entries()) {
  test(`opens social quick-sheet figures ${batch + 1} at high text scale offline`, async ({ page, context }, info) => {
    test.setTimeout(120000);
    await page.setViewportSize({ width: 320, height: 840 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await prepare(page, true);
    await context.setOffline(true);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const initial = learning(await storage(page));
    for (const [topic, _lesson, title] of rows) {
      await test.step(title, async () => {
        await page.goto(`./#/cheatsheets?topic=${topic}`);
        const selector = `[data-section-figure="${title}"]`;
        const figure = page.locator(`.cheat-section ${selector}`);
        await expect(figure.getByRole("img")).toBeVisible();
        const previous = await figure.innerText();
        const next = figure.getByRole("button", { name: "İleri", exact: true });
        const pick = figure.locator("button.sf-pick").first();
        if (await next.isVisible()) await next.press("Enter");
        else if (await pick.isVisible()) await pick.press("Enter");
        else await figure.getByRole("slider").press("ArrowRight");
        await expect.poll(() => figure.innerText()).not.toBe(previous);
        await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`${topic}.png`));
        expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
      });
    }
    expect(learning(await storage(page))).toEqual(initial);
  });
}
