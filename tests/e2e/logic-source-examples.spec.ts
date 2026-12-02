import { expect, test } from "@playwright/test";
import { divisorCounterexampleTitle, implicationFigureTitle, implicationSignsTitle } from "../../src/learning/logicSourceExamples";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("yanlış koşul satırı, özgün çözüm ve karşı örnek çevrimdışı açılır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${implicationFigureTitle}"]`;
  await page.goto("./#/lesson?id=mantik-onerme");
  const source = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?" });
  const more = source.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  await expect(source.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=26"]')).toHaveCount(2);
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: implicationFigureTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  await expect(figure).toContainText("Öncül 1, sonuç 1. Koşul doğru.");
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(figure).toContainText("Öncül 1, sonuç 0. Koşul yanlış.");
  await next.press("Enter");
  await expect(figure).toContainText("Öncül 0, sonuç 1. Koşul doğru.");
  await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("kosullu-onerme-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-224");
  for (const title of [implicationSignsTitle, divisorCounterexampleTitle]) {
    const example = page.locator(".worked-example").filter({ hasText: title });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
  }
  await expect(page.getByRole("row").filter({ hasText: "24 ÷ (3 + 4)" })).toContainText("Kalan 3");
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
