import { expect, test } from "@playwright/test";
import { toyDisplacementTitle, vestDisplacementTitle } from "../../src/learning/sourceBuoyancyTransfer";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("checks floating systems and reveals the toy's displaced volume offline", async ({ context, page }) => {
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
    const selector = (title: string) => `${section} figure[data-section-figure="${title}"]`;
    const vest = page.locator(selector(vestDisplacementTitle));
    await expect(vest).toContainText("0,075 m³ = 75 L");
    await vest.getByRole("slider", { name: "Sıvının özkütlesi" }).press("End");
    await expect(vest).toContainText("0,06 m³ = 60 L");
    await expect(vest.getByRole("img").getByText("Fk = 750 N", { exact: true })).toBeVisible();

    const toy = page.locator(selector(toyDisplacementTitle));
    await expect(toy).not.toContainText("4,5 N");
    await expect(toy).toContainText("Hacim kapalı");
    const next = toy.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(toy).toContainText("4,5 N");
    await expect(toy).not.toContainText("0,45 L");
    await next.press("Enter");
    await expect(toy).toContainText("0,00045 m³ = 0,45 L");
    await expect(toy).not.toContainText("Hacim kapalı");

    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      for (const title of [vestDisplacementTitle, toyDisplacementTitle]) {
        expect((await page.evaluate(svgLayoutAudit, { scope: selector(title), figuresOnly: true, explore: true })).issues).toEqual([]);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
