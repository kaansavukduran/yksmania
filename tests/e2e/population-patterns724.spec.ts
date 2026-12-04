import { expect, test } from "@playwright/test";
import { distributionSampleTitle, shorePopulationTitle, wolfPackTitle } from "../../src/learning/populationDistributionEvidence";
import { cactusSpacingTitle, daisySpacingTitle, penguinSpacingTitle, pineSpacingTitle } from "../../src/learning/populationFieldPatterns";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("samples equal areas and compares six population observations offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface] of [
    ["lesson?id=ekoloji-populasyon", ".guide-section"],
    ["cheatsheets?topic=detail-327", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    for (const title of [shorePopulationTitle, wolfPackTitle, penguinSpacingTitle, pineSpacingTitle, daisySpacingTitle, cactusSpacingTitle]) {
      const opener = page.locator(surface).getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => opener.getByRole("img").evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
    }
    const figure = page.locator(`${surface} figure[data-section-figure="${distributionSampleTitle}"]`);
    const sample = figure.getByRole("spinbutton", { name: "Örnekleme karesi, sayıyla", exact: true });
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByText(/Yerel yoğunluk 0,5625 birey\/m²/)).toBeVisible();
    await sample.fill("2");
    await expect(figure.getByText(/Yerel yoğunluk 0 birey\/m²/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("population-sample.png"));
    await next.press("Enter");
    await expect(figure.getByText(/Yerel yoğunluk 0,25 birey\/m²/)).toBeVisible();
    await next.press("Enter");
    await sample.fill("4");
    await expect(figure.getByText(/Yerel yoğunluk 0,3125 birey\/m²/)).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
