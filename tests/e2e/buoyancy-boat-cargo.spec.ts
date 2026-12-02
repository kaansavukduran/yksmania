import { expect, test } from "@playwright/test";
import { boatCargoTitle } from "../../src/learning/buoyancyBoatCargo";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the boat load and measures both effects offline", async ({ page, context }) => {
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
    const selector = `${section} figure[data-section-figure="${boatCargoTitle}"]`;
    const model = page.locator(selector);
    await expect(model).toContainText("Toplam 2,8 L");
    await expect(model).toContainText("Teknenin kaldırması 28 N. Su yüksekliği 16 cm.");
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(model).toContainText("Toplam 2,1 L");
    await expect(model).toContainText("Teknenin kaldırması 20 N. Su yüksekliği 15 cm.");
    await expect(model.getByRole("img").getByText("15 cm", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
