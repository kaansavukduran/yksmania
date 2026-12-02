import { expect, test } from "@playwright/test";
import { balancedPlantChoicesExampleTitle, balancedPlantChoicesTitle } from "../../src/learning/balancedPlantChoices";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("eşit boyutlu seçimleri tabloda ve şeklin üç adımında çevrimdışı karşılaştırır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const lessonId = "tyt-mat-kombinasyon-kaynak-034";
  await page.goto(`./#/lesson?id=${lessonId}`);
  await expect(page.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=33"]').first())
    .toBeAttached();
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: balancedPlantChoicesTitle, exact: true }).press("Enter");
  const selector = `[data-section-figure="${balancedPlantChoicesTitle}"]`;
  const model = page.locator(selector).first();
  await expect(page.getByRole("cell", { name: "Böğürtlen", exact: true })).toBeVisible();
  await expect(model).toContainText("Toplam 9, yasak çiftli 1, geçerli 8 düzen.");
  await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(model).toContainText("Toplam 9, yasak çiftli 4, geçerli 5 düzen.");
  await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("iki-tur.png"));
  await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(model).toContainText("Toplam 1, yasak çiftli 1, geçerli 0 düzen.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await page.goto(`./#/cheatsheets?topic=topic-${lessonId}`);
  const example = page.locator(".worked-example").filter({ hasText: balancedPlantChoicesExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img").first()).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
