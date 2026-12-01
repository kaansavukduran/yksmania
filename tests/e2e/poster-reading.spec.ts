import { expect, test } from "@playwright/test";
import { posterReadingExample, posterReadingTitle } from "../../src/learning/posterReading";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Özgün afişin katılım koşulları ders, Kopya Kağıdı ve hikâyede çevrimdışı okunur", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${posterReadingTitle}"]`;

  await page.goto("./#/lesson?id=metin-tablo-gorsel-yorumlama");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: "Afiş ve koşulları birlikte oku", exact: true }).click();
  const poster = page.locator(selector).first();
  await expect(poster.getByRole("img")).toHaveAccessibleName(/16 yaş ve üzeri.*Ön kayıt zorunlu.*Giriş ücretsiz/);
  await poster.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(poster).toContainText("Yaş ve ön kayıt iki ayrı koşuldur.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await poster.getByRole("img").screenshot({ path: info.outputPath("harita-atolyesi-afis-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-282");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Harita Atölyesi", exact: true }) });
  await expect(table.getByRole("cell", { name: "Ön kayıt zorunlu", exact: true })).toBeVisible();
  const example = page.locator(".worked-example").filter({ hasText: posterReadingExample.title });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=infografigin-kayip-olcegi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const related = page.locator(".academy-example").filter({ hasText: posterReadingTitle });
  await related.locator("summary").press("Enter");
  await expect(related.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
