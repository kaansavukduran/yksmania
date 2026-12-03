import { expect, test } from "@playwright/test";
import { waterStockTitle } from "../../src/learning/mebiWaterStock";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the denominator from all water to freshwater in both offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=su-hayat-cevre", ".guide-section"],
    ["./#/cheatsheets?topic=detail-167", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${waterStockTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("Tuzlu su %97,5 · Tatlı su %2,5");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("Buz ve kalıcı kar %68,7 · Tatlı yer altı suyu %30,1 · Yüzey ve diğer tatlı su %1,2");
    const table = page.locator(section).filter({
      has: page.getByRole("heading", { name: waterStockTitle, exact: true }),
    }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(6);
    await expect(table.getByRole("row").nth(2).locator(".guide-table-cell-value")).toHaveText(["Dünya’daki tüm su", "Tatlı su", "%2,5"]);
    await expect(table.getByRole("row").nth(3).locator(".guide-table-cell-value")).toHaveText(["Yalnız tatlı su", "Buz ve kalıcı kar", "%68,7"]);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
