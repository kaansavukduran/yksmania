import { expect, test } from "@playwright/test";
import { bottleBlownStepTitle, bottlePitchExample, bottlePitchTitle, bottleStruckStepTitle } from "../../src/learning/mebiBottlePitch";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the difference between blowing and striking through the same offline model", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${bottlePitchTitle}"]`;
    const figure = page.locator(scope);
    const model = figure.getByRole("img");
    const fill = figure.getByRole("slider", { name: "Şişenin suyla dolu oranı", exact: true });
    await fill.press("Home");
    await expect(figure.getByText(/Ağza üfleme 200 Hz/)).toBeVisible();
    await expect(figure.getByText(/Cama vurma 700 Hz/)).toBeVisible();
    await fill.press("End");
    await expect(model.getByText("400 Hz", { exact: true })).toBeVisible();
    await expect(model.getByText("350 Hz", { exact: true })).toBeVisible();
    await expect(figure.getByText(/Hava boşluğu ilk hacmin %25/)).toBeVisible();
    await expect(figure.getByText(/Etkin kütle ilk değerin 4 katı/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".guide-section") {
      await captureStudyDiagram(page, model, info.outputPath("sise-frekans-karsilastirma-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: bottlePitchExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const blown = solution.locator(`figure[data-section-figure="${bottleBlownStepTitle}"]`).getByRole("img");
      const struck = solution.locator(`figure[data-section-figure="${bottleStruckStepTitle}"]`).getByRole("img");
      await expect(blown.getByText("400 Hz", { exact: true })).toBeVisible();
      await expect(blown.getByText("350 Hz", { exact: true })).toHaveCount(0);
      await expect(struck.getByText("350 Hz", { exact: true })).toBeVisible();
      await expect(struck.getByText("400 Hz", { exact: true })).toHaveCount(0);
      await expect(solution).toContainText("400 Hz");
      await expect(solution).toContainText("350 Hz");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
