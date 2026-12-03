import { expect, test } from "@playwright/test";
import { ammoniumLewisStep, lewisIonCounts, lewisQuickMethod, lewisStructureComparisonTitle } from "../../src/learning/lewisBudgetMethods";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares Lewis diagrams and ion tables in the lesson and separate sheet offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [path, section] of [
    ["./#/lesson?id=kimyasal-turler-lewis", ".guide-section"],
    ["./#/cheatsheets?topic=detail-152", ".cheat-section"],
  ]) {
    await page.goto(path);
    const titled = (title: string) => page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    await expect(titled(lewisQuickMethod.title).getByRole("table").getByRole("row")).toHaveCount(8);
    const ionTable = titled(lewisIonCounts.title).getByRole("table");
    await expect(ionTable.getByRole("row", { name: /Mg²⁺ 2 0 10/ })).toBeVisible();
    await expect(ionTable.getByRole("row", { name: /S²⁻ 6 8 18/ })).toBeVisible();
    const selector = `${section} figure[data-section-figure="${lewisStructureComparisonTitle}"]`;
    const comparison = page.locator(selector);
    await expect(comparison).toContainText("HCl: 1 bağ çifti ve 3 yalnız çift. Toplam 8");
    await comparison.getByRole("button", { name: "CO₂", exact: true }).press("Enter");
    await expect(comparison).toContainText("CO₂: 4 bağ çifti ve 4 yalnız çift. Toplam 16");
    await comparison.getByRole("button", { name: "NH₃", exact: true }).press("Space");
    await expect(comparison).toContainText("NH₃: 3 bağ çifti ve 1 yalnız çift. Toplam 8");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
    await page.setViewportSize({ width: 320, height: 860 });
    const example = page.locator(".worked-example").filter({ hasText: "Amonyak ile amonyum aynı çizim değildir" });
    const solutionFigure = example.locator(`figure[data-section-figure="${ammoniumLewisStep}"]`);
    await expect(solutionFigure).toBeHidden();
    await example.locator("summary").first().click();
    if (section === ".guide-section") await example.getByRole("button", { name: "Çözümün tamamını göster" }).click();
    else await example.getByText("Çözümü adım adım gör", { exact: true }).click();
    await expect(solutionFigure).toBeVisible();
    await expect(solutionFigure).toContainText("NH₄⁺: 4 bağ çifti ve 0 yalnız çift");
  }
  expect(learning(await storage(page))).toEqual(before);
});
