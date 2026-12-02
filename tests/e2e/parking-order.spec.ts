import { expect, test } from "@playwright/test";
import { parkingOrderExampleTitle, parkingOrderTitle } from "../../src/learning/parkingOrder";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("ortak AYT arşivini ve altı park düzenini açar", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const lessonId = "tyt-mat-permutasyon-kaynak-032";
  await page.goto(`./#/lesson?id=${lessonId}`);
  await expect(page.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=31"]').first()).toBeAttached();
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: parkingOrderTitle, exact: true }).press("Enter");
  const selector = `[data-section-figure="${parkingOrderTitle}"]`;
  const model = page.locator(selector).first();
  for (const pattern of ["2 / 0 / 0", "0 / 2 / 0", "0 / 0 / 2", "1 / 1 / 0", "1 / 0 / 1"]) {
    await expect(model).toContainText(`Şeritlere göre erken araç sayısı: ${pattern}.`);
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  }
  await expect(model).toContainText("Şeritlere göre erken araç sayısı: 0 / 1 / 1.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("park.png"));
  await page.goto(`./#/cheatsheets?topic=topic-${lessonId}`);
  const example = page.locator(".worked-example").filter({ hasText: parkingOrderExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img").first()).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
