import { expect, test } from "@playwright/test";
import { liquidLayersTitle, liquidSlopeTitle } from "../../src/learning/buoyancyImmiscibleLayers";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads both source diagrams and balances two liquid layers offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [path, section] of [
    ["./#/lesson?id=sivilarin-kaldirma-kuvveti", ".guide-section"],
    ["./#/cheatsheets?topic=detail-126", ".cheat-section"],
  ]) {
    await page.goto(path);
    const selector = (title: string) => `${section} figure[data-section-figure="${title}"]`;
    const slopes = page.locator(selector(liquidSlopeTitle));
    await expect(slopes.getByRole("img").getByText("K · 1 kg", { exact: true })).toBeVisible();
    await expect(slopes.getByRole("img").getByText("L · 0,8 kg", { exact: true })).toBeVisible();
    const model = page.locator(selector(liquidLayersTitle));
    const slider = model.getByRole("slider", { name: "Üst katman kalınlığı" });
    await expect(model).toContainText("K’da kalan hacim 0,6 L, L’de kalan hacim 0 L");
    await slider.press("ArrowRight");
    await expect(model).toContainText("K’da kalan hacim 0,4 L, L’de kalan hacim 0,25 L");
    await expect(model).toContainText("4 N ve 2 N. Toplam 6 N");
    await slider.press("End");
    await expect(model).toContainText("K’da kalan hacim 0 L, L’de kalan hacim 0,75 L");
    await expect(model).toContainText("Blok artık yalnız L’de yüzüyor");
    expect((await page.evaluate(svgLayoutAudit, { scope: selector(liquidSlopeTitle), figuresOnly: true })).issues).toEqual([]);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector(liquidLayersTitle), figuresOnly: true, explore: true })).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
