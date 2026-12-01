import { expect, test } from "@playwright/test";
import { hydrogenChlorideBondTitle, hydrogenChlorideExampleTitle } from "../../src/learning/bondEnergyTeaching";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Bağ enerjisi çizimi ve Kopya Kağıdı örnekte verilen 242 kJ/mol değerini kullanır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${hydrogenChlorideBondTitle}"]`;
  await page.goto("./#/lesson?id=ayt-entalpi-bag-hess");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: hydrogenChlorideBondTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  await expect(figure).toContainText("436 + 242 = +678 kJ");
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(figure).toContainText("−2 · 431 = −862 kJ");
  await next.press("Enter");
  await expect(figure).toContainText("678 − 862 = −184 kJ");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("bag-enerjisi-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-424");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Enerji katkısı (kJ)", exact: true }) });
  await expect(table.getByRole("cell", { name: "+242", exact: true })).toBeVisible();
  const example = page.locator(".worked-example").filter({ hasText: hydrogenChlorideExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
