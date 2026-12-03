import { expect, test } from "@playwright/test";
import { lewisDecisionTitle, lewisErrorTitle, speciesKindTitle, valenceGroupTitle } from "../../src/learning/lewisSourceMethods";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("keeps the four source tables selectable and readable in both offline readers", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=kimyasal-turler-lewis", ".guide-section"], ["./#/cheatsheets?topic=detail-152", ".cheat-section"]]) {
    await page.goto(route);
    const table = (title: string) => page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
    await expect(table(speciesKindTitle).getByRole("row")).toHaveCount(5);
    const saltExamples = table(speciesKindTitle).getByRole("cell", { name: "NaCl, MgCl₂", exact: true });
    await expect(saltExamples.locator(".guide-table-cell-value")).toHaveText("NaCl, MgCl₂");
    await expect(table(valenceGroupTitle).getByRole("row")).toHaveCount(9);
    await expect(table(valenceGroupTitle).getByRole("row", { name: /18 8, He 2 Ne, He/ })).toBeVisible();
    await expect(table(lewisErrorTitle).getByRole("row")).toHaveCount(8);
    await expect(table(lewisErrorTitle).getByRole("cell", { name: "H’yi iki bağla ortaya koymak" })).toBeVisible();
    await expect(table(lewisDecisionTitle).getByRole("row")).toHaveCount(6);
    await expect(table(lewisDecisionTitle).getByRole("cell", { name: "Toplam yük sıfır olmalı." })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
