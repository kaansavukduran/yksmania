import { expect, test } from "@playwright/test";
import { turkeyAgePyramidTitle } from "../../src/learning/turkeyAgePyramid";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Türkiye nüfus piramidinin 11 satırı aynı iki ölçekle çevrimdışı kurulur", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${turkeyAgePyramidTitle}"]`;

  await page.goto("./#/lesson?id=nufus-piramitleri");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: turkeyAgePyramidTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  await expect(figure).toContainText("0–9 yaş: erkek 5.881.123, kadın 5.586.348 kişi.");
  await expect(figure.getByRole("img").getByText("Milyon kişi", { exact: true })).toBeVisible();
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(figure).toContainText("10–19 yaş: erkek 6.613.633, kadın 6.273.991 kişi.");
  await next.press("Enter");
  await next.press("Enter");
  await expect(figure).toContainText("100+ yaş: erkek 1.107, kadın 6.525 kişi.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await figure.getByRole("img").screenshot({ path: info.outputPath("turkiye-nufus-piramidi-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-66");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Erkek (kişi)", exact: true }) });
  await expect(table.getByRole("row")).toHaveCount(12);
  const oldest = table.getByRole("row").filter({ has: page.getByRole("cell", { name: "100+", exact: true }) });
  await expect(oldest.getByRole("cell").nth(2)).toHaveAccessibleName("6.525");
  const example = page.locator(".worked-example").first();
  await expect(example.locator(":scope > summary")).toHaveText("0–9 ve 10–19 yaş satırlarını karşılaştır");
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=piramitin-ayna-kutulari");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const related = page.locator(".academy-example").filter({ hasText: turkeyAgePyramidTitle });
  await related.locator("summary").press("Enter");
  await expect(related.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
