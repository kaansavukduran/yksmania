import { expect, test } from "@playwright/test";
import { pressureMethodLimits, pressureQuickMethods, pressureRatioTitle } from "../../src/learning/sourcePressureMethods";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("uses pressure-method tables and a keyboard-operated ratio diagram offline", async ({ context, page }) => {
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
    const titledSection = (title: string) => page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    const methods = titledSection(pressureQuickMethods.title).getByRole("table");
    await expect(methods.getByRole("row")).toHaveCount(10);
    await expect(methods.getByRole("cell", { name: "İki sıvılı U borusu" })).toBeVisible();
    await expect(titledSection(pressureMethodLimits.title).getByRole("table").getByRole("row")).toHaveCount(5);
    const selector = `${section} figure[data-section-figure="${pressureRatioTitle}"]`;
    const figure = page.locator(selector);
    await expect(figure).toContainText("3 ÷ 2 = 1,5");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(figure).toContainText("1 ÷ 2 = 0,5");
    await next.press("Enter");
    await expect(figure).toContainText("0,5 ÷ 0,5 = 1");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
