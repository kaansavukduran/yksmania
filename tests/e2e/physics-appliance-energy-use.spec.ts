import { expect, test } from "@playwright/test";
import { applianceEnergyExampleTitle, applianceEnergyTitle } from "../../src/learning/applianceEnergyUse";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("elektrikli aletlerin güç ve süre tablosunu iki çevrimdışı okuyucuda karşılaştırır", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=elektrik-akimi"],
    [".cheat-section", "cheatsheets?topic=detail-123"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${applianceEnergyTitle}"]`;
    const figure = page.locator(scope);
    const section = page.locator(surface).filter({ has: page.locator(`figure[data-section-figure="${applianceEnergyTitle}"]`) });
    const table = section.getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(8);
    await expect(table.getByRole("row").nth(1)).toContainText("7,2 kWh");
    await expect(table.getByRole("row").nth(7)).toContainText("2,4 kWh");
    const graphic = figure.getByRole("img");
    await expect(graphic.getByText("12", { exact: true })).toBeVisible();
    await expect(graphic.getByText("24", { exact: true })).toBeVisible();
    const readout = (value: string) => figure.getByText(value, { exact: true });
    await expect(readout("Buzdolabı. 0,3 kW × 24 saat = 7,2 kWh.")).toBeVisible();
    await figure.getByRole("slider", { name: "Referans sürenin payı", exact: true }).press("Home");
    await expect(readout("Buzdolabı. 0,3 kW × 0 saat = 0 kWh.")).toBeVisible();
    await figure.getByRole("slider", { name: "Referans sürenin payı", exact: true }).press("End");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(readout("Elektrikli fırın. 2 kW × 1 saat = 2 kWh.")).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: applianceEnergyExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${applianceEnergyExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText("Buzdolabı: 0,3 kW × 24 saat = 7,2 kWh.", { exact: true })).toBeVisible();
    await solution.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(solution.getByText("Elektrikli fırın: 2 kW × 1 saat = 2 kWh.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("firin-enerji-alani.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
