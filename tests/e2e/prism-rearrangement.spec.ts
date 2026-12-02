import { expect, test } from "@playwright/test";
import { prismRearrangementTitle } from "../../src/learning/prismPressureRearrangement";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("moves the cut prism across four states in both offline readers", async ({ page, context }) => {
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
    const selector = `${section} figure[data-section-figure="${prismRearrangementTitle}"]`;
    const diagram = page.locator(selector);
    const next = diagram.getByRole("button", { name: "İleri", exact: true });
    await expect(diagram).toContainText("toplam kuvvet G. Temas alanı A.");
    await next.press("Enter");
    await expect(diagram).toContainText("toplam kuvvet G/2. Temas alanı A/2.");
    await next.press("Enter");
    await expect(diagram).toContainText("toplam kuvvet G. Temas alanı A.");
    await next.press("Enter");
    await expect(diagram).toContainText("toplam kuvvet G. Temas alanı A/2.");
    await expect(diagram).toContainText("İlk basınca göre basınç 2P.");
    await diagram.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(diagram).toContainText("İlk basınca göre basınç P.");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
