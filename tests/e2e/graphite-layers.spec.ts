import { expect, test } from "@playwright/test";
import { graphiteLayersExampleTitle, graphiteLayersTitle } from "../../src/learning/graphiteLayers";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Grafit tabakası kayarken işaretli karbon aynı üç komşuya bağlı kalır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${graphiteLayersTitle}"]`;
  await page.goto("./#/lesson?id=karbon-kimyasina-giris");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: graphiteLayersTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  const slider = figure.getByRole("slider", { name: "Alt tabakanın konumu", exact: true });
  await slider.press("Home");
  await expect(figure).toContainText("2 birim sola kaydı. Üstteki karbonun 3 kovalent bağı aynı.");
  await slider.press("End");
  await expect(figure).toContainText("2 birim sağa kaydı. Üstteki karbonun 3 kovalent bağı aynı.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("grafit-iki-tabaka-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-445");
  const example = page.locator(".worked-example").filter({ hasText: graphiteLayersExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).first().getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=karbonun-sehir-planlari");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  await expect(page.locator(selector).first().getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
