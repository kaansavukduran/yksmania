import { expect, test } from "@playwright/test";
import { formedIdentityTitle, observedPropertyTitle, retainedIdentityTitle } from "../../src/learning/mebiChangeExamples";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("reads the physical and chemical evidence tables in both offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=fiziksel-kimyasal-degisimler", ".guide-section"], ["./#/cheatsheets?topic=detail-160", ".cheat-section"]]) {
    await page.goto(route);
    const rows = (title: string) => page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("row");
    await expect(rows(retainedIdentityTitle)).toHaveCount(13);
    await expect(rows(retainedIdentityTitle).filter({ hasText: "Yoğurttan ayran" })).toContainText("seyreltir");
    await expect(rows(observedPropertyTitle)).toHaveCount(3);
    await expect(rows(observedPropertyTitle).filter({ hasText: "Gökkuşağının" })).toContainText("Işık su damlalarında");
    await expect(rows(formedIdentityTitle)).toHaveCount(16);
    await expect(rows(formedIdentityTitle).filter({ hasText: "Sütten yoğurt" })).toContainText("laktik asit");
    await expect(page.getByText("Sütten yoğurt, yoğurttan ayran", { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
