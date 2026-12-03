import { expect, test } from "@playwright/test";
import { labApparatus, labApparatusComparisonsTitle, labApparatusTitle, labInstrumentPairs } from "../../src/learning/labApparatus";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("recognizes twelve instruments and compares three pairs offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=kimya-guvenlik", ".guide-section"],
    ["./#/cheatsheets?topic=detail-142", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${labApparatusTitle}"]`;
    const figure = page.locator(scope);
    for (const [index, item] of labApparatus.entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      const image = figure.getByRole("img");
      await expect(image.getByText(item.name, { exact: true })).toBeVisible();
      expect(await image.locator("line, path, circle, polygon, polyline").count()).toBeGreaterThan(0);
      await expect(figure).toContainText(item.form);
      await expect(figure).toContainText(item.purpose);
    }
    const comparisonScope = `${section} figure[data-section-figure="${labApparatusComparisonsTitle}"]`;
    const comparison = page.locator(comparisonScope);
    for (const [index, pair] of labInstrumentPairs.entries()) {
      if (index > 0) await comparison.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      const image = comparison.getByRole("img");
      await expect(image.getByText(pair.left, { exact: true })).toBeVisible();
      await expect(image.getByText(pair.right, { exact: true })).toBeVisible();
      await expect(comparison).toContainText(pair.feature);
      await expect(comparison).toContainText(pair.use);
    }

    for (const [heading, rows] of [[labApparatusTitle, 13], [labApparatusComparisonsTitle, 4]] as const) {
      const table = page.locator(section).filter({ has: page.getByRole("heading", { name: heading, exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(rows);
    }
    for (const area of [scope, comparisonScope]) {
      expect(await page.evaluate(svgLayoutAudit, { scope: area, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
