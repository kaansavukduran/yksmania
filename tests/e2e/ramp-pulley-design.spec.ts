import { expect, test } from "@playwright/test";
import { rampPulleyExampleTitle, rampPulleyTitle } from "../../src/learning/rampPulleyDesign";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Rampa ve makara seçimi kuvvet ve ip sınırını gerçek ders ve kağıtta karşılaştırır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${rampPulleyTitle}"]`;
  await page.goto("./#/lesson?id=basit-makineler-ayt");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: rampPulleyTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  await expect(figure).toContainText("Çekme kuvveti 10 N, çekilen ip 1 m");
  await expect(figure).toContainText("Düzenek sınırı aşar");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("Çekme kuvveti 5 N, çekilen ip 2 m");
  await expect(figure).toContainText("Düzenek iki sınırı karşılar");
  const limit = figure.getByRole("slider", { name: "Çekme kuvveti sınırı", exact: true });
  await limit.press("Home");
  await expect(figure).toContainText("Düzenek sınırı aşar");
  await limit.press("End");
  await expect(figure).toContainText("Düzenek iki sınırı karşılar");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("rampa-makara-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-373");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "İp yolu (m)", exact: true }) });
  await expect(table.getByRole("row").filter({ hasText: "Hareketli makara" })).toContainText("5");
  const example = page.locator(".worked-example").filter({ hasText: rampPulleyExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=makaranin-yari-kuvvet-sayaci");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const related = page.locator(".academy-example").filter({ hasText: rampPulleyTitle });
  await related.locator("summary").press("Enter");
  await expect(related.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
