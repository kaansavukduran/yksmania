import { expect, test } from "@playwright/test";
import { rolleConditionsTitle, rolleExampleTitle } from "../../src/learning/rolleConditions";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Rolle koşulları dört farklı grafikle çevrimdışı karşılaştırılır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=ayt-turev-alma-kurallari");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: rolleConditionsTitle, exact: true }).click();
  await expect(page.getByText(/Michel Rolle, 1691’de yayımlanan/)).toBeVisible();
  const selector = `[data-section-figure="${rolleConditionsTitle}"]`;
  const figure = page.locator(selector).first();
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  await expect(figure).toContainText("Yatay teğet x = 2’de.");
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("rolle-teget-320.png") });
  for (const reading of [
    "İç aralığın köşesinde türev yok.",
    "Uç değerleri 0 ve 4.",
    "Sağ uçta süreklilik bozulur.",
  ]) {
    await next.press("Enter");
    await expect(figure).toContainText(reading);
    await expect(figure).toContainText("Bu grafikte yatay teğet yok.");
  }
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("rolle-uc-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-475");
  const example = page.locator(".worked-example").filter({ hasText: rolleExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
