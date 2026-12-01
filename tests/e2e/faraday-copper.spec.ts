import { expect, test } from "@playwright/test";
import { faradayCopperExampleTitle, faradayCopperTitle } from "../../src/learning/faradayCopper";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Faraday modeli akım ve süre değişince aynı yükü ders, kağıt ve hikâyede gösterir", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${faradayCopperTitle}"]`;
  await page.goto("./#/lesson?id=faraday-yasalari");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: faradayCopperTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  await expect(figure).toContainText("2 A · 1800 s = 3.600 C");
  await expect(figure).toContainText("1,18 g");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("4 A · 1800 s = 7.200 C");
  await expect(figure).toContainText("2,37 g");
  const duration = figure.getByRole("slider", { name: "Süre", exact: true });
  for (let i = 0; i < 3; i++) await duration.press("ArrowLeft");
  await expect(figure).toContainText("4 A · 900 s = 3.600 C");
  await expect(figure).toContainText("1,18 g");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("faraday-akim-sure-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-443");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Bakır (g)", exact: true }) });
  await expect(table.getByRole("cell", { name: "3600", exact: true })).toHaveCount(2);
  const example = page.locator(".worked-example").filter({ hasText: faradayCopperExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=faraday-turnikesinin-iki-bileti");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  await expect(page.locator(selector).first().getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
