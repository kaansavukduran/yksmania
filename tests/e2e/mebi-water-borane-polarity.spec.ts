import { expect, test } from "@playwright/test";
import { waterBoraneTitle } from "../../src/learning/mebiWaterBoranePolarity";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads the actual water and borane geometries in both offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=molekullerde-polarlik-apolarlik", ".guide-section"], ["./#/cheatsheets?topic=detail-156", ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${waterBoraneTitle}"]`;
    const drawing = page.locator(scope);
    await expect(drawing.locator("svg").getByText("Açısal · 104,5°", { exact: true })).toBeVisible();
    await expect(drawing).toContainText("O yönünde net dipol kalır");
    await drawing.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(drawing.locator("svg").getByText("Düzlem üçgen · 120°", { exact: true })).toBeVisible();
    await expect(drawing.locator("svg").getByText("Net ok = 0", { exact: true })).toBeVisible();
    const table = page.locator(section).filter({ has: page.getByRole("heading", { name: waterBoraneTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row").nth(1)).toContainText("Sıfırdan farklı · polar");
    await expect(table.getByRole("row").nth(2)).toContainText("Sıfır · apolar");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
