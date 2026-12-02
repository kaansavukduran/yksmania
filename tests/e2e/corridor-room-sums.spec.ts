import { expect, test } from "@playwright/test";
import { corridorRoomSumsExampleTitle, corridorRoomSumsTitle } from "../../src/learning/corridorRoomSums";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("iki çıkışlı koridorda altı odanın toplamını çevrimdışı okur", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=sayi-problemleri");
  await expect(page.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=33"]').first())
    .toBeAttached();
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: corridorRoomSumsTitle, exact: true }).press("Enter");
  const selector = `[data-section-figure="${corridorRoomSumsTitle}"]`;
  const model = page.locator(selector).first();
  const results = ["0", "3", "4", "0", "5", "9"];
  for (const value of results.slice(0, -1)) {
    await expect(model).toContainText(`Yol toplamı ${value}.`);
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  }
  await expect(model).toContainText("Çıkılan oda 2. Geçilen odalar: 5, 4.");
  await expect(model).toContainText("Yol toplamı 9.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("koridor.png"));
  await page.goto("./#/cheatsheets?topic=detail-210");
  const example = page.locator(".worked-example").filter({ hasText: corridorRoomSumsExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img").first()).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
