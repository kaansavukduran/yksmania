import { expect, test } from "@playwright/test";
import { ecosystemContextTitle, healthContextTitle, sodiumAndSaltExample, substancePaths } from "../../src/learning/substanceContext";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares chemical forms and exposure paths in both offline readers", async ({ page, context }) => {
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
    for (const title of [healthContextTitle, ecosystemContextTitle]) {
      const table = page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(14);
      await expect(table.getByRole("row").filter({ hasText: "Klor gazı" })).toContainText("Cl₂");
      await expect(table.getByRole("row").filter({ hasText: "Karbon monoksit" })).toContainText("CO");
      await expect(table.getByRole("row").filter({ hasText: "Karbon dioksit" })).toContainText("CO₂");
    }
    const scope = `${section} figure[data-section-figure="${ecosystemContextTitle}"]`;
    const figure = page.locator(scope);
    for (const [index, path] of substancePaths.entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      for (const label of path.labels) {
        await expect(figure.getByRole("img").getByText(label, { exact: true })).toBeVisible();
      }
      await expect(figure).toContainText(path.detail);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    await expect(page.getByText(sodiumAndSaltExample.title, { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
