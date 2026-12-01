import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";
import { populationSeriesTitle } from "../../src/learning/populationSeries";

const selector = `[data-section-figure="${populationSeriesTitle}"]`;

test("Nüfus grafiğinin yılları, ölçekleri ve ortak endeksi çevrimdışı okunur", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  await page.goto("./#/lesson?id=ekoloji-populasyon");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: populationSeriesTitle, exact: true }).click();
  const model = page.locator(selector).first();
  const year = model.getByRole("slider", { name: "Yıl", exact: true });
  await expect(model).toContainText("Türkiye 85.518.661 kişi. Dünya 8.140.897.523 kişi.");
  await expect(model.locator("svg")).toContainText("Milyon kişi");
  await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(model.locator("svg")).toContainText("Milyar kişi");
  await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(model).toContainText("Türkiye endeksi 152,67, dünya endeksi 153,63.");
  await model.getByRole("img").screenshot({ path: info.outputPath("nufus-endeksleri-320.png") });
  await year.press("Home");
  await expect(model).toContainText("Türkiye endeksi 100, dünya endeksi 100.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-327");
  const sheet = page.locator(".cheat-section").filter({ has: page.locator(selector) });
  await expect(sheet.getByRole("cell", { name: "8.140.897.523", exact: true })).toBeVisible();
  await expect(sheet.locator(selector)).toContainText("85.518.661 kişi");

  await page.goto("./#/academy?id=populasyon-gisesinin-dort-kapisi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const activity = page.locator(".academy-example").filter({ hasText: populationSeriesTitle });
  await activity.locator("summary").press("Enter");
  await activity.getByRole("slider", { name: "Yıl", exact: true }).press("Home");
  await expect(activity.locator(selector)).toContainText("Türkiye 56.015.628 kişi. Dünya 5.298.962.018 kişi.");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
