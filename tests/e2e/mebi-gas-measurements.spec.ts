import { expect, test } from "@playwright/test";
import { pairedThermometerTitle, pistonCompressionTitle } from "../../src/learning/mebiGasMeasurements";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compresses the same gas particles and reads paired temperature scales offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=gazlar-hal-degisim-plazma", ".guide-section"],
    ["./#/cheatsheets?topic=detail-165", ".cheat-section"],
  ]) {
    await page.goto(route);
    const pistonScope = `${section} figure[data-section-figure="${pistonCompressionTitle}"]`;
    const piston = page.locator(pistonScope);
    await piston.getByRole("slider", { name: "Hacim", exact: true }).press("Home");
    await expect(piston).toContainText("İki durumda da 12 tanecik var. Hacim 2V → 1V.");
    await expect(piston).toContainText("ilk değerin 2 katı");
    await piston.getByRole("slider", { name: "Hacim", exact: true }).press("End");
    await expect(piston).toContainText("2V → 2V");

    const thermometerScope = `${section} figure[data-section-figure="${pairedThermometerTitle}"]`;
    const thermometer = page.locator(thermometerScope);
    await thermometer.getByRole("slider", { name: "Sıcaklık", exact: true }).press("Home");
    await expect(thermometer).toContainText("0 °C = 273,15 K");
    await thermometer.getByRole("slider", { name: "Sıcaklık", exact: true }).press("End");
    await expect(thermometer).toContainText("100 °C = 373,15 K");
    const table = page.locator(section).filter({
      has: page.getByRole("heading", { name: pairedThermometerTitle, exact: true }),
    }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    await expect(table.getByRole("row").nth(4)).toContainText("6,02214076 × 10²³");
    for (const scope of [pistonScope, thermometerScope]) {
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
