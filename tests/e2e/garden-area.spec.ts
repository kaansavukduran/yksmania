import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";
import { gardenAreaTitle } from "../../src/learning/gardenArea";

const selector = `[data-section-figure="${gardenAreaTitle}"]`;

test("Üç çit kenarı ders, Kopya Kağıdı ve hikâyede aynı alan modelini açar", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  await page.goto("./#/lesson?id=turev-teget");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: gardenAreaTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  const depth = figure.getByRole("slider", { name: "Duvara dik kenar (m)" });
  await expect(figure).toContainText("x = 4 m, y = 16 m. A = 64 m² ve A′ = 8.");
  for (let i = 0; i < 4; i++) await depth.press("ArrowRight");
  await expect(figure).toContainText("x = 6 m, y = 12 m. A = 72 m² ve A′ = 0.");
  await figure.getByRole("img").screenshot({ path: info.outputPath("bahce-plani-320.png") });
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure.locator("svg text").filter({ hasText: /^72$/ })).toBeVisible();
  await figure.getByRole("img").screenshot({ path: info.outputPath("bahce-alani-320.png") });
  await depth.press("End");
  await expect(figure).toContainText("Bu sınırda bir kenar sıfır. Bahçe oluşmaz.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-476");
  const summary = page.locator(".cheat-section").filter({ has: page.locator(selector) });
  await expect(summary.getByRole("cell", { name: "72", exact: true })).toBeVisible();
  await expect(summary.locator(selector)).toContainText("A = 64 m²");

  await page.goto("./#/academy?id=teget-ustasinin-ikinci-civisi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const activity = page.locator(".academy-example").filter({ hasText: gardenAreaTitle });
  await activity.locator("summary").press("Enter");
  await expect(activity.locator(selector)).toContainText("A = 64 m²");
  await activity.getByRole("slider", { name: "Duvara dik kenar (m)" }).press("Home");
  await expect(activity.locator(selector)).toContainText("Bu sınırda bir kenar sıfır. Bahçe oluşmaz.");
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
