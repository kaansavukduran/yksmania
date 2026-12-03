import { expect, test } from "@playwright/test";
import { closedVaporTitle } from "../../src/learning/mebiClosedVapor";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows transfer in both directions in the offline lesson and sheet", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=buharlasma-buhar-basinci", ".guide-section"],
    ["./#/cheatsheets?topic=detail-163", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${closedVaporTitle}"]`;
    const figure = page.locator(scope);
    const table = page.locator(section).filter({
      has: page.getByRole("heading", { name: "Kaynamadan buharlaşabilir", exact: true }),
    }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(4);
    await expect(figure).toContainText("sıvıda 14, buharda 0 tanecik. Toplam 14.");
    await expect(figure).toContainText("4 buharlaşır, 0 yoğuşur. Buhardaki sayı 4 olur.");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("4 buharlaşır, 2 yoğuşur. Buhardaki sayı 6 olur.");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("4 buharlaşır, 4 yoğuşur. Buhardaki sayı 6 olur.");
    await expect(figure).toContainText("Geçişler eşit hızda sürer.");
    await expect(table.getByRole("row").last().locator(".guide-table-cell-value")).toHaveText(["Dinamik denge", "4", "4", "6 → 6"]);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
