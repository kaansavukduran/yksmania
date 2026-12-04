import { expect, test } from "@playwright/test";
import { opticalPlateExample, opticalPlateSolutionTitle, opticalPlateTitle } from "../../src/learning/mebiOpticalPlate";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("keeps parallel plate directions while the perpendicular shift changes offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${opticalPlateTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const input = figure.getByRole("slider", { name: /Normalden geliş açısı/ });
    await expect(diagram.getByText("Dik kayma: 0,33 cm", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(diagram.getByText("Dik kayma: 0,66 cm", { exact: true })).toBeVisible();
    await next.press("Enter");
    await input.press("End");
    await expect(diagram.getByText("Dik kayma: 1,54 cm", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Geliş ve çıkış açısı 60°" })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("levha-kaymasi-320.png"));
    await input.press("Home");
    await expect(diagram.getByText("Dik kayma: 0 cm", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: opticalPlateExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${opticalPlateSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("0 cm");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
