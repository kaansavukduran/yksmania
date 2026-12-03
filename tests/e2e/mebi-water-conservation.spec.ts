import { expect, test } from "@playwright/test";
import { waterConservationTitle } from "../../src/learning/mebiWaterConservation";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reconciles the daily leak with the water budget in both readers and the story", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=su-hayat-cevre", ".guide-section"],
    ["./#/cheatsheets?topic=detail-167", ".cheat-section"],
    ["./#/academy?id=muslugun-su-butcesi", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: waterConservationTitle }).press("Enter");
    } else {
      const table = page.locator(section).filter({
        has: page.getByRole("heading", { name: waterConservationTitle, exact: true }),
      }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(11);
      await expect(table.getByRole("cell", { name: "Uygun arıtılmış suyu yeniden kullan", exact: true })).toBeVisible();
    }
    const scope = `${section} figure[data-section-figure="${waterConservationTitle}"]`;
    const figure = page.locator(scope);
    const rate = figure.getByRole("slider", { name: "Kaçak debisi", exact: true });
    await expect(figure).toContainText("= 72 L/gün.");
    await rate.press("Home");
    await expect(figure).toContainText("= 0 L/gün.");
    await rate.press("End");
    await expect(figure).toContainText("= 144 L/gün.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
