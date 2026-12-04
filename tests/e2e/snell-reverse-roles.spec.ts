import { expect, test } from "@playwright/test";
import { snellReverseExample, snellReverseSolutionTitle, snellReverseTitle } from "../../src/learning/mebiSnellReverse";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reverses the ray, angle values and relative index without moving the interface", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${snellReverseTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const readings = figure.getByRole("listitem");

    await expect(readings.filter({ hasText: "Geliş açısı 30°. Çıkış açısı 22°" })).toBeVisible();
    await expect(readings.filter({ hasText: "indisi 4/3" })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(readings.filter({ hasText: "Geliş açısı 22°. Çıkış açısı 30°" })).toBeVisible();
    await expect(readings.filter({ hasText: "indisi 3/4" })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("tersinir-kirilma-320.png"));

    const input = figure.getByRole("slider", { name: /Havadaki ışın açısı/ });
    await input.press("Home");
    await expect(readings.filter({ hasText: "Geliş açısı 0°. Çıkış açısı 0°" })).toBeVisible();
    await input.press("End");
    await expect(readings.filter({ hasText: "Geliş açısı 40,5°. Çıkış açısı 60°" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: snellReverseExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${snellReverseSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("30°");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
