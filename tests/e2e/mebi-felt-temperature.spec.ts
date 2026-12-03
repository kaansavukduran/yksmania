import { expect, test } from "@playwright/test";
import { feltTemperatureTitle } from "../../src/learning/mebiFeltTemperature";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("keeps the measured temperature fixed while the humidity index changes", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=kaynama-bagil-nem", ".guide-section"],
    ["./#/cheatsheets?topic=detail-164", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${feltTemperatureTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("Ölçüm 35 °C. Bağıl nem %5. Tablodaki indeks 32 °C.");
    await expect(figure).toContainText("tahminde MGM %40’ın altında indeks yayımlamaz");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(figure).toContainText("Ölçüm 35 °C. Bağıl nem %40. Tablodaki indeks 37 °C.");
    await next.press("Enter");
    await expect(figure).toContainText("Ölçüm 35 °C. Bağıl nem %50. Tablodaki indeks 41 °C.");
    const table = page.locator(section).filter({
      has: page.getByRole("heading", { name: feltTemperatureTitle, exact: true }),
    }).getByRole("table");
    await expect(table.getByRole("row").nth(1).locator(".guide-table-cell-value")).toHaveText(["35", "5", "32"]);
    await expect(table.getByRole("row").nth(3).locator(".guide-table-cell-value")).toHaveText(["35", "50", "41"]);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
