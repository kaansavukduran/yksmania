import { expect, test } from "@playwright/test";
import { buoyancyMethodExceptions, forceDirectionsTitle } from "../../src/learning/sourceBuoyancyMethods";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the three vertical forces and the method table in both offline readers", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [path, section] of [
    ["./#/lesson?id=sivilarin-kaldirma-kuvveti", ".guide-section"],
    ["./#/cheatsheets?topic=detail-126", ".cheat-section"],
  ]) {
    await page.goto(path);
    const group = page.locator(section).filter({ has: page.getByRole("heading", { name: buoyancyMethodExceptions.title, exact: true }) });
    const table = group.getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    await expect(table.getByRole("cell", { name: "Yoğunluk", exact: true })).toBeVisible();
    const selector = `${section} figure[data-section-figure="${forceDirectionsTitle}"]`;
    const diagram = page.locator(selector);
    await expect(diagram).toContainText("İp 12 N yukarı.");
    await expect(diagram).toContainText("Denge için kaldırma 8 N yukarı.");
    const next = diagram.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(diagram).toContainText("İp 7 N aşağı.");
    await expect(diagram).toContainText("Denge için kaldırma 10 N yukarı.");
    await next.press("Enter");
    await expect(diagram).toContainText("El 5 N aşağı.");
    await expect(diagram).toContainText("Denge için kaldırma 9 N yukarı.");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
