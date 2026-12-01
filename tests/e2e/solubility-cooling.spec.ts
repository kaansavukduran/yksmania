import { expect, test } from "@playwright/test";
import { solubilityCoolingExampleTitle, solubilityCoolingTitle } from "../../src/learning/solubilityCooling";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Çözünürlük eğrisi ve kristal kütlesi soğumada birlikte çevrimdışı okunur", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${solubilityCoolingTitle}"]`;
  await page.goto("./#/lesson?id=ayt-cozunurluk");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: solubilityCoolingTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  const slider = figure.getByRole("slider", { name: "Sıcaklık", exact: true });
  await expect(figure).toContainText("Sıvı doymamış");
  await slider.press("ArrowLeft");
  await expect(figure).toContainText("Sıvı doymuş ve tabanda katı yok");
  await slider.press("Home");
  await expect(figure).toContainText("20 g’ı çözünmüş, 40 g’ı kristal");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("cozunurluk-egrisi-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-422");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "X kristali (g)", exact: true }) });
  await expect(table.getByRole("cell", { name: "40", exact: true })).toHaveCount(2);
  const example = page.locator(".worked-example").filter({ hasText: solubilityCoolingExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=doymus-kabin-taban-fisi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const related = page.locator(".academy-example").filter({ hasText: solubilityCoolingTitle });
  await related.locator("summary").press("Enter");
  await expect(related.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
