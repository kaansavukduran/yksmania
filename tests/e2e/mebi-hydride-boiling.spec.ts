import { expect, test } from "@playwright/test";
import { hydrideBoilingTitle } from "../../src/learning/mebiHydrideBoiling";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const exampleTitle = "İlk nokta bütün grubun en üstünde olmak zorunda mı?";

test("reads all twelve source points and works through the counterexample offline", async ({ page, context }, testInfo) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=hidrojen-bagi", ".guide-section"], ["./#/cheatsheets?topic=detail-159", ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${hydrideBoilingTitle}"]`;
    const plot = page.locator(scope);
    const table = page.locator(section).filter({ has: page.getByRole("heading", { name: hydrideBoilingTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    await expect(table.getByRole("row").nth(1)).toContainText("H₂O · 100 °C");
    await expect(table.getByRole("row").nth(4)).toContainText("SbH₃ · −17 °C");
    const svg = plot.locator("svg");
    await expect(svg.getByText("Kaynama (°C)", { exact: true })).toBeVisible();
    await expect(svg.getByText("Periyot", { exact: true })).toBeVisible();
    await expect(svg.getByText("15", { exact: true })).toBeVisible();
    if (section === ".guide-section") await captureStudyDiagram(page, svg, testInfo.outputPath("three-groups.png"));
    for (const [formula, reading] of [["NH₃", "NH₃ −33 °C"], ["H₂O", "H₂O 100 °C"], ["HF", "HF 20 °C"]]) {
      await plot.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(svg.getByText(formula, { exact: true })).toBeVisible();
      await expect(plot).toContainText(reading);
    }
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
    await expect(page.getByText(exampleTitle, { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
