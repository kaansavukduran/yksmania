import { expect, test } from "@playwright/test";
import { fixedDepthVolumeTitle, preservedPressureDifferenceTitle } from "../../src/learning/sourcePressureConditions";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("separates two pressure quantities and holds the depth difference offline", async ({ page, context }) => {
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
    const container = page.locator(selector(fixedDepthVolumeTitle));
    for (const [volume, weight] of [[4, 40], [6, 60], [3, 30]]) {
      await expect(container).toContainText("taban kuvveti 40 N");
      await expect(container).toContainText(`Kapta ${volume} L su var. Suyun ağırlığı ${weight} N.`);
      if (volume !== 3) await container.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    const piston = page.locator(selector(preservedPressureDifferenceTitle));
    await expect(piston).toContainText("0,1 m: 6 kPa. 0,3 m: 8 kPa. Fark 2 kPa.");
    await piston.getByRole("slider", { name: "Pistona ek kuvvet" }).press("Home");
    await expect(piston).toContainText("0,1 m: 1 kPa. 0,3 m: 3 kPa. Fark 2 kPa.");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      for (const title of [fixedDepthVolumeTitle, preservedPressureDifferenceTitle]) {
        expect((await page.evaluate(svgLayoutAudit, { scope: selector(title), figuresOnly: true, explore: true })).issues).toEqual([]);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
