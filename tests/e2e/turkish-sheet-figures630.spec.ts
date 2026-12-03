import { expect, test } from "@playwright/test";
import { tytTurkishStudySheetFigures } from "../../src/learning/tytTurkishStudySheetFigures";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

for (const group of [tytTurkishStudySheetFigures.slice(0, 9), tytTurkishStudySheetFigures.slice(9)]) {
  test(`uses ${group.length} Turkish quick-sheet figures with the keyboard and offline`, async ({ page, context }, info) => {
    test.setTimeout(120000);
    await page.setViewportSize({ width: 320, height: 850 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await prepare(page, true);
    await context.setOffline(true);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const initial = learning(await storage(page));
    for (const [topicId, _lessonId, title] of group) {
      await test.step(title, async () => {
        await page.goto(`./#/cheatsheets?topic=${topicId}`);
        const selector = `[data-section-figure="${title}"]`;
        const figure = page.locator(`.cheat-section ${selector}`);
        const graphic = figure.getByRole("img");
        await expect(graphic).toBeVisible();
        const before = await figure.innerText();
        const next = figure.getByRole("button", { name: "İleri", exact: true });
        const item = figure.locator("button.sf-pick").first();
        if (await next.isVisible()) await next.press("Enter");
        else if (await item.isVisible()) await item.press("Enter");
        else await figure.getByRole("slider").press("End");
        await expect.poll(() => figure.innerText()).not.toBe(before);
        await captureStudyDiagram(page, graphic, info.outputPath(`${topicId}.png`));
        const layout = await page.evaluate(svgLayoutAudit, { scope: selector });
        expect(layout.issues).toEqual([]);
      });
    }
    expect(learning(await storage(page))).toEqual(initial);
  });
}
