import { expect, test } from "@playwright/test";
import { depthPressureTitle } from "../../src/learning/hydrostaticPressureReference";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares water-only and total pressure on the same depth graph offline", async ({ page, context }) => {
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
    const selector = `${section} figure[data-section-figure="${depthPressureTitle}"]`;
    const diagram = page.locator(selector);
    await expect(diagram).toContainText("0,8 m derinde. Suyun katkısı 8 kPa.");
    await expect(diagram.getByRole("img").getByText("0,5", { exact: true })).toBeVisible();
    await diagram.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(diagram).toContainText("Toplam basınç 108 kPa.");
    await expect(diagram.getByRole("img").getByText("105", { exact: true })).toBeVisible();
    const depth = diagram.getByRole("slider", { name: "Düşey derinlik" });
    await depth.press("Home");
    await expect(diagram).toContainText("0 m derinde. Toplam basınç 100 kPa.");
    await depth.press("End");
    await expect(diagram).toContainText("1 m derinde. Toplam basınç 110 kPa.");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
