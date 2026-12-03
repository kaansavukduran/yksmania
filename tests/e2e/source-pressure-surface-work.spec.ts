import { expect, test } from "@playwright/test";
import { hydraulicWorkTitle, wallForceTitle } from "../../src/learning/sourcePressureSurfaceWork";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reconciles hydraulic work and force on two surfaces in both offline readers", async ({ page, context }) => {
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
    const pistons = page.locator(selector(hydraulicWorkTitle));
    await expect(pistons).toContainText("1.200 N. Dar piston 20 cm iner, geniş piston 1 cm çıkar.");
    await expect(pistons).toContainText("Taşınan hacim 100 cm³.");
    await expect(pistons).toContainText("ideal iş 12 J ve 12 J.");
    await pistons.getByRole("slider", { name: "Küçük pistonun inişi" }).press("Home");
    await expect(pistons).toContainText("Taşınan hacim 0 cm³.");
    const wall = page.locator(selector(wallForceTitle));
    await expect(wall).toContainText("6 kPa × 0,20 m² = 1.200 N.");
    await expect(wall).toContainText("Yan kuvvet 900 N.");
    await wall.getByRole("slider", { name: "Su yüksekliği", exact: true }).press("End");
    await expect(wall).toContainText("8 kPa × 0,20 m² = 1.600 N.");
    await expect(wall).toContainText("Yan kuvvet 1.600 N.");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      for (const title of [hydraulicWorkTitle, wallForceTitle]) {
        expect((await page.evaluate(svgLayoutAudit, { scope: selector(title), figuresOnly: true, explore: true })).issues).toEqual([]);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
