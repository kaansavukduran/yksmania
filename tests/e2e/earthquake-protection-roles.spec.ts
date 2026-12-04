import { expect, test } from "@playwright/test";
import {
  earthquakeHoldExampleTitle,
  earthquakeProtectionExample,
  earthquakeProtectionStages,
  earthquakeProtectionTitle,
} from "../../src/learning/mebiEarthquakeProtection";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("shows the three indoor earthquake actions in both readers offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${earthquakeProtectionTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    for (const [index, stage] of earthquakeProtectionStages.entries()) {
      await expect(diagram.getByText(stage.label, { exact: true })).toBeVisible();
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: false })).toMatchObject({ issues: [] });
      if (index < 2) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, diagram, info.outputPath("afet-tutun-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: earthquakeProtectionExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const drawing = solution.locator(`figure[data-section-figure="${earthquakeHoldExampleTitle}"]`).getByRole("img");
      await expect(drawing.getByText("Tutun", { exact: true })).toBeVisible();
      await expect(solution).toContainText("Sarsıntı bittikten sonra");
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
