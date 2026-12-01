import { expect, test } from "@playwright/test";
import { formationEnergyTitle, formationExampleTitle } from "../../src/learning/formationEnergy";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Oluşum entalpisi suyun fazına göre derste, kağıtta ve hikâyede değişir", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${formationEnergyTitle}"]`;
  await page.goto("./#/lesson?id=ayt-entalpi-bag-hess");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: formationEnergyTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  await expect(figure).toContainText("ΔH = −966 − (−75) = −891 kJ");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("ΔH = −878 − (−75) = −803 kJ");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("entalpi-faz-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-424");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Suyun fazı", exact: true }) });
  await expect(table.getByRole("cell", { name: "−891", exact: true })).toBeVisible();
  const example = page.locator(".worked-example").filter({ hasText: formationExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=hess-haritasinin-ters-otobusu");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const related = page.locator(".academy-example").filter({ hasText: formationEnergyTitle });
  await related.locator("summary").press("Enter");
  await expect(related.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
