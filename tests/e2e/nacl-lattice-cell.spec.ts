import { expect, test } from "@playwright/test";
import { naclCellTitle } from "../../src/learning/mebiNaClCell";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("counts neighbors and shared cell positions in both readers offline", async ({ page, context }, testInfo) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=iyonik-bag-ve-guclu-etkilesimler", ".guide-section"], ["./#/cheatsheets?topic=detail-153", ".cheat-section"]]) {
    await page.goto(route);
    const selector = `${section} figure[data-section-figure="${naclCellTitle}"]`;
    const figure = page.locator(selector);
    if (section === ".guide-section") await captureStudyDiagram(page, figure.locator("svg"), testInfo.outputPath("cell-mobile.png"));
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("Merkezdeki Na⁺ için altı Cl⁻ komşu");
    if (section === ".guide-section") await captureStudyDiagram(page, figure.locator("svg"), testInfo.outputPath("neighbors-mobile.png"));
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("4 Na⁺ ve 4 Cl⁻. En sade oran 1:1");
    const cellRows = page.locator(section).filter({ has: page.getByRole("heading", { name: naclCellTitle, exact: true }) }).getByRole("table").getByRole("row");
    await expect(cellRows).toHaveCount(5);
    await expect(cellRows.filter({ hasText: "Kenar ortası" })).toContainText("1/4");
    await expect(cellRows.filter({ hasText: "Köşe" })).toContainText("1/8");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
