import { expect, test } from "@playwright/test";
import { gasVesselComparisonTitle, measurementInstrumentsTitle, waterManometerTitle } from "../../src/learning/sourcePressureGas";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares water levels and the two gas vessels in both offline readers", async ({ page, context }) => {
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
    const water = page.locator(selector(waterManometerTitle));
    await expect(water).toContainText("100 + 1,5 = 101,5 kPa.");
    const next = water.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(water).toContainText("100 − 1,5 = 98,5 kPa.");
    await next.press("Enter");
    await expect(water).toContainText("0 + 1,5 = 1,5 kPa.");
    await water.getByRole("slider", { name: "Su düzeyleri arasındaki fark" }).press("End");
    await expect(water).toContainText("0 + 3 = 3 kPa.");
    const gas = page.locator(selector(gasVesselComparisonTitle));
    await expect(gas).toContainText("Rijit kap 150 kPa ve 2 L.");
    await expect(gas).toContainText("Hareketli piston 100 kPa ve 3 L.");
    await gas.getByRole("slider", { name: "Son sıcaklık" }).press("End");
    await expect(gas).toContainText("Rijit kap 200 kPa ve 2 L.");
    await expect(gas).toContainText("Hareketli piston 100 kPa ve 4 L.");
    const tools = page.locator(section).filter({ has: page.getByRole("heading", { name: measurementInstrumentsTitle, exact: true }) });
    await expect(tools.getByRole("table").getByText("Batimetre", { exact: true })).toBeVisible();
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      for (const title of [waterManometerTitle, gasVesselComparisonTitle]) {
        expect((await page.evaluate(svgLayoutAudit, { scope: selector(title), figuresOnly: true, explore: true })).issues).toEqual([]);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
