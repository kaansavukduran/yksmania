import { expect, test } from "@playwright/test";
import { bondEnergyTitle } from "../../src/learning/mebiBondEnergy";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the 40 kJ/mol marker with two different identity outcomes offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=zayif-etkilesimler", ".guide-section"], ["./#/cheatsheets?topic=detail-158", ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${bondEnergyTitle}"]`;
    const picture = page.locator(scope);
    await expect(picture).toContainText("44 kJ/mol");
    await expect(picture).toContainText("O–H bağları korunur");
    await expect(picture.locator("svg").getByText("40", { exact: true })).toBeVisible();
    await picture.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(picture).toContainText("436 kJ/mol");
    await expect(picture).toContainText("Bir H₂ molekülü yerine iki H atomu oluşur");
    const table = page.locator(section).filter({ has: page.getByRole("heading", { name: "Enerji sayısını ve gözlenen olayı ayrı oku", exact: true }) }).getByRole("table");
    await expect(table.getByRole("row").nth(1)).toContainText("Korunur");
    await expect(table.getByRole("row").nth(2)).toContainText("Değişir");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
