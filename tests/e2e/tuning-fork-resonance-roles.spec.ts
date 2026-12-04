import { expect, test } from "@playwright/test";
import { forkDetunedExampleTitle, forkResonanceExample, forkResonanceExampleTitle, forkResonanceTitle } from "../../src/learning/mebiTuningForkResonance";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares one driver with two natural frequencies in both readers offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${forkResonanceTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "İkinci diyapazonun doğal frekansı", exact: true });
    await expect(diagram.getByText("440 Hz", { exact: true })).toBeVisible();
    await expect(diagram.getByText("420 Hz doğal", { exact: true })).toBeVisible();
    await expect(diagram.getByText("İkinci diyapazonun genliği %61", { exact: true })).toBeVisible();
    for (let step = 0; step < 4; step++) await slider.press("ArrowRight");
    await expect(diagram.getByText("440 Hz doğal", { exact: true })).toBeVisible();
    await expect(diagram.getByText("İkinci diyapazonun genliği %100", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, diagram, info.outputPath("iki-diyapazon-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: forkResonanceExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      for (const [title, label] of [[forkDetunedExampleTitle, "420 Hz doğal"], [forkResonanceExampleTitle, "440 Hz doğal"]]) {
        const stepDiagram = solution.locator(`figure[data-section-figure="${title}"]`).getByRole("img");
        await expect(stepDiagram.getByText(label, { exact: true })).toBeVisible();
      }
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
