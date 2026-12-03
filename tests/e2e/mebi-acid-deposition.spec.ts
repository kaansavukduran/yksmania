import { expect, test } from "@playwright/test";
import { acidDepositionTitle } from "../../src/learning/mebiAcidDeposition";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes sulfur, nitrogen and background acidity paths offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=doga-ve-kimya", ".guide-section"],
    ["./#/cheatsheets?topic=detail-166", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${acidDepositionTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("img").getByText("Sülfat", { exact: true })).toBeVisible();
    await expect(figure.getByRole("img").getByText("Kuru birikim", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("img").getByText("Nitrat", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("img").getByText("Temiz yağış", { exact: true })).toBeVisible();
    await expect(figure).toContainText("yaklaşık pH 5,6");
    const table = page.locator(section).filter({
      has: page.getByRole("heading", { name: acidDepositionTitle, exact: true }),
    }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(4);
    await expect(table.getByRole("row").nth(2).locator(".guide-table-cell-value")).toHaveText([
      "NOₓ", "Yüksek sıcaklıkta yanma", "Nitrat ve nitrik asit",
    ]);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
