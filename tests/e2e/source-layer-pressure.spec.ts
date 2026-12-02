import { expect, test } from "@playwright/test";
import { oilColumnTitle, oilWaterDepthTitle } from "../../src/learning/sourceLayerPressure";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("keeps pressure from two layers and equal levels comparable offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [path, section] of [
    ["./#/lesson?id=basinc", ".guide-section"],
    ["./#/cheatsheets?topic=detail-125", ".cheat-section"],
  ]) {
    await page.goto(path);
    const selector = (title: string) => `${section} figure[data-section-figure="${title}"]`;
    const layers = page.locator(selector(oilWaterDepthTitle));
    const height = layers.getByRole("slider", { name: "Yağ kalınlığı" });
    await expect(layers).toContainText("2,4 + 4 = 6,4 kPa.");
    await height.press("Home");
    await expect(layers).toContainText("0 + 4 = 4 kPa.");
    await height.press("End");
    await expect(layers).toContainText("4 + 4 = 8 kPa.");
    const tube = page.locator(selector(oilColumnTitle));
    await expect(tube).toContainText("yağ 0,25 m ve su 0,2 m.");
    await expect(tube).toContainText("Yağın katkısı 2 kPa. Sağ koldaki suyun katkısı da 2 kPa.");
    await tube.getByRole("slider", { name: "Üstteki yağ sütunu" }).press("End");
    await expect(tube).toContainText("yağ 0,4 m ve su 0,32 m.");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      for (const title of [oilWaterDepthTitle, oilColumnTitle]) {
        expect((await page.evaluate(svgLayoutAudit, { scope: selector(title), figuresOnly: true, explore: true })).issues).toEqual([]);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
