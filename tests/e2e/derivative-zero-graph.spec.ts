import { expect, test } from "@playwright/test";
import { derivativeZeroExampleTitle, derivativeZeroTitle } from "../../src/learning/derivativeZeroGraph";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("türev grafiğindeki tek sıfır ve negatif aralık çevrimdışı ayırt edilir", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=turev-teget");
  const source = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const more = source.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  await expect(source.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=30"]')).toHaveCount(1);
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: derivativeZeroTitle, exact: true }).click();
  const selector = `[data-section-figure="${derivativeZeroTitle}"]`;
  const figure = page.locator(selector).first();
  await expect(figure).toContainText("f′(0) = 3, f′(2) = 0, f′(4) = 2.");
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("turev-grafigi-320.png") });
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("f(0) = 0, f(2) = 3, f(4) = 5.");
  await figure.getByRole("slider", { name: "Türevin düşey kayması", exact: true }).press("Home");
  await expect(figure).toContainText("f(0) = 0, f(2) = -1, f(4) = -3.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-476");
  const example = page.locator(".worked-example").filter({ hasText: derivativeZeroExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
