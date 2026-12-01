import { expect, test } from "@playwright/test";
import { buretTitrationTitle } from "../../src/learning/buretTitration";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Büret örneği 20 mL’deki eşdeğerliği derste ve Kopya Kağıdı’nda aynı eğriden okur", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${buretTitrationTitle}"]`;

  await page.goto("./#/lesson?id=ayt-titrasyon");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: "Büret örneğinde hesaplanan pH değerleri", exact: true }).click();
  const figure = page.locator(selector).first();
  const slider = figure.getByRole("slider", { name: "Örnekte eklenen NaOH", exact: true });
  await expect(figure).toContainText("pH = 7");
  await slider.press("ArrowLeft");
  await expect(figure).toContainText("Artan H⁺: 0,1 mmol. Toplam hacim 44 mL.");
  await slider.press("ArrowRight");
  await slider.press("ArrowRight");
  await expect(figure).toContainText("Artan OH⁻: 0,1 mmol. Toplam hacim 46 mL.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await figure.getByRole("img").screenshot({ path: info.outputPath("buret-titrasyonu-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-435");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Hesaplanan pH", exact: true }) });
  const atEquivalence = table.getByRole("row").filter({ has: page.getByRole("cell", { name: "20", exact: true }) });
  await expect(atEquivalence.getByRole("cell").nth(2)).toHaveAccessibleName("7,00");
  const example = page.locator(".worked-example").filter({ hasText: "Büretten bilinmeyen derişime" });
  await example.locator(":scope > summary").press("Enter");
  await expect(example.locator(selector)).toHaveCount(0);
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
