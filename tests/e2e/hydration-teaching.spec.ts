import { expect, test } from "@playwright/test";
import { hydrationExampleTitle, hydrationTitle } from "../../src/learning/hydrationTeaching";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("İyon çevresinde suyun yönü üç adımda ve tablodan çevrimdışı okunur", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${hydrationTitle}"]`;
  await page.goto("./#/lesson?id=ayt-cozucu-cozunen");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: hydrationTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  await expect(figure).toContainText("Katyon Na⁺: suyun O (δ−) ucu");
  const advance = figure.getByRole("button", { name: "İleri", exact: true });
  await advance.press("Enter");
  await expect(figure).toContainText("Anyon Cl⁻: suyun H (δ+) uçları");
  await advance.press("Enter");
  await expect(figure).toContainText("Katyon Na⁺: suyun O (δ−) ucu");
  await expect(figure).toContainText("Anyon Cl⁻: suyun H (δ+) uçları");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("hidratasyon-karsilastirma-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-418");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Su molekülünün iyona dönük ucu", exact: true }) });
  await expect(table.getByRole("cell", { name: "H (δ+)", exact: true })).toBeVisible();
  const example = page.locator(".worked-example").filter({ hasText: hydrationExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=su-oklarinin-iyon-yonu");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  await expect(page.locator(selector).first().getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
