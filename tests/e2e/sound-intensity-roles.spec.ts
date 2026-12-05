import { expect, test } from "@playwright/test";
import { soundIntensityExample, soundIntensityExampleTitle, soundIntensityTitle } from "../../src/learning/mebiSoundIntensity";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads the physical intensity behind the decibel scale offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=ses-deprem-dalgalari"],
    [".cheat-section", "cheatsheets?topic=detail-130"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${soundIntensityTitle}"]`;
    const figure = page.locator(scope);
    const chart = figure.getByRole("img");
    const scale = figure.getByRole("slider", { name: "Ses şiddeti düzeyi", exact: true });
    await expect(chart.getByText("60 dB", { exact: true })).toBeVisible();
    await expect(chart.getByText("10⁻⁶ W/m²", { exact: true })).toBeVisible();
    await scale.press("ArrowRight");
    await expect(chart.getByText("10⁻⁵ W/m²", { exact: true })).toBeVisible();
    await scale.press("Home");
    await expect(chart.getByText("10⁻¹² W/m²", { exact: true })).toBeVisible();
    await scale.press("End");
    await expect(chart.getByText("140 dB", { exact: true })).toBeVisible();
    await expect(chart.getByText("10² W/m²", { exact: true })).toBeVisible();
    await expect(figure.getByText("Havai fişek", { exact: false })).toBeVisible();
    await scale.press("ArrowLeft");
    await scale.press("ArrowLeft");
    await expect(chart.getByText("1 W/m²", { exact: true })).toBeVisible();
    await expect(figure.getByText("Polis sireni", { exact: false })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".guide-section") {
      await captureStudyDiagram(page, chart, info.outputPath("desibel-ve-siddet-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: soundIntensityExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const difference = solution.locator(`figure[data-section-figure="${soundIntensityExampleTitle}"]`).getByRole("img");
      await expect(difference.getByText("Şiddet 100 kat", { exact: true })).toBeVisible();
      await expect(solution).toContainText("20 dB");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
