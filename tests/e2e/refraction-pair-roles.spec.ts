import { expect, test } from "@playwright/test";
import { refractionPairExample, refractionPairSolutionTitle, refractionPairTitle } from "../../src/learning/mebiRefractionPair";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("uses the same normal to compare water waves and light offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=isigin-kirilmasi"],
    [".cheat-section", "cheatsheets?topic=detail-135"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${refractionPairTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const readings = figure.getByRole("listitem");
    const input = figure.getByRole("slider", { name: /Normalden geliş açısı/ });
    await expect(diagram.getByText("Derin su", { exact: true })).toBeVisible();
    await expect(readings.filter({ hasText: "geliş 30°, kırılma 22°" })).toBeVisible();
    await expect(readings.filter({ hasText: "Sığ suda aralık daha kısa" })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("su-dalgasinda-kirilma-320.png"));

    await input.press("Home");
    await expect(readings.filter({ hasText: "geliş 0°, kırılma 0°" })).toBeVisible();
    await expect(readings.filter({ hasText: "Dik geçişte yön değişmez" })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(diagram.getByText("Hava", { exact: true })).toBeVisible();
    await input.press("End");
    await expect(readings.filter({ hasText: "geliş 60°, kırılma 40,5°" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: refractionPairExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${refractionPairSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("22°");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
