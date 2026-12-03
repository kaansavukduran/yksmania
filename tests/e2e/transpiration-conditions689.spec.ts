import { expect, test } from "@playwright/test";
import { transpirationCases, transpirationConditionsTitle } from "../../src/learning/transpirationConditions";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares all seven transpiration curves and adjustable levels offline in both readers", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=stoma-nodul-mikoriza", ".guide-section"],
    ["cheatsheets?topic=detail-350", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const figure = page.locator(`${surface} figure[data-section-figure="${transpirationConditionsTitle}"]`);
    const svg = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Koşul basamağı", exact: true });
    await expect(svg).toHaveAccessibleName(/göreli terleme hızı/i);
    for (const [index, scenario] of transpirationCases.entries()) {
      await expect(svg.getByText(scenario.axis, { exact: true })).toBeVisible();
      await slider.press("Home");
      await expect(slider).toHaveValue("1");
      await expect(figure.getByText(/Seçilen düzey: çok düşük/)).toBeVisible();
      await slider.press("End");
      await expect(slider).toHaveValue("5");
      await expect(figure.getByText(/Seçilen düzey: çok yüksek/)).toBeVisible();
      await expect(figure.getByText(scenario.relation, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath(`etken-${index}-320.png`));
      if (index < transpirationCases.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(svg.getByText("Yaprak içi CO₂", { exact: true })).toBeVisible();
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: transpirationConditionsTitle, exact: true }) });
    await expect(section.getByRole("rowheader")).toHaveCount(7);
    await expect(section.getByRole("rowheader", { name: "Dış ortamdaki CO₂", exact: true })).toBeVisible();
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
