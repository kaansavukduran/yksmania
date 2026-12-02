import { expect, test } from "@playwright/test";
import { equalDepthTitle } from "../../src/learning/mebiHydrostaticFilling";
import { pressureExperimentTitle, pulleyContactTitle } from "../../src/learning/sourceSolidPressureExperiments";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("makes comparisons with a pulley and pressure experiment using source figures offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [path, section] of [
    ["./#/lesson?id=basinc", ".guide-section"],
    ["./#/cheatsheets?topic=detail-125", ".cheat-section"],
  ]) {
    await page.goto(path);
    const selector = (title: string) => `${section} figure[data-section-figure="${title}"]`;
    const pulley = page.locator(selector(pulleyContactTitle));
    await expect(pulley).toContainText("Yüke zeminin tepkisi 120 N. Yükün basıncı 2.000 Pa.");
    await expect(pulley).toContainText("Öğrencinin zemine uyguladığı kuvvet 360 N.");
    await pulley.getByRole("slider", { name: "İp gerilmesi" }).press("End");
    await expect(pulley).toContainText("Öğrencinin zemine uyguladığı kuvvet 300 N.");
    const experiment = page.locator(selector(pressureExperimentTitle));
    await expect(experiment).toContainText("Taban alanı aynı. Ağırlık değişir.");
    await expect(experiment.getByRole("img").getByText("25 kPa", { exact: true })).toBeVisible();
    await experiment.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(experiment).toContainText("Ağırlık aynı. Temas alanı değişir.");
    await expect(experiment.getByRole("img").getByText("16 kPa", { exact: true })).toBeVisible();
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      for (const title of [pulleyContactTitle, pressureExperimentTitle]) {
        expect((await page.evaluate(svgLayoutAudit, { scope: selector(title), figuresOnly: true, explore: true })).issues).toEqual([]);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("uses three vessels in the existing story while its separate challenge keeps its own evidence", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  await page.getByRole("link", { name: "Su Cetvelinin Derinlik Ölçümü", exact: true }).click();
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  const vessel = page.locator(`figure[data-section-figure="${equalDepthTitle}"]`);
  await expect(vessel).toContainText("I, II ve III: 10 kPa su basıncı.");
  await vessel.getByRole("slider", { name: "Derinlik h (m)" }).press("End");
  await expect(vessel).toContainText("I, II ve III: 15 kPa su basıncı.");
  expect(learning(await storage(page))).toEqual(before);
  expect((await storage(page)).explorations["academy:derine-bakan-su-cetveli"]?.completed).not.toBe(true);

  await page.getByRole("button", { name: "Göreve geç" }).click();
  await page.getByRole("radio", { name: "2", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await page.getByRole("button", { name: "Bölümü bitir" }).click();
  await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
  expect((await storage(page)).explorations["academy:derine-bakan-su-cetveli"]?.completed).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
