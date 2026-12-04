import { expect, test } from "@playwright/test";
import { lightBeamDistanceExample, lightBeamDistanceTitle, lightBeamExampleTitle, lightParallelExampleTitle } from "../../src/learning/mebiLightBeamDistance";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("moves the same sensor through a divergent beam and a parallel beam offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=isik-bilgisi"],
    [".cheat-section", "cheatsheets?topic=detail-131"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${lightBeamDistanceTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const distance = figure.getByRole("slider", { name: "B konumunun uzaklığı", exact: true });
    await expect(drawing.getByText("9 lx", { exact: true })).toBeVisible();
    await distance.press("End");
    await expect(drawing.getByText("6 m", { exact: true })).toBeVisible();
    await expect(drawing.getByText("4 lx", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(drawing.getByText("36 lx", { exact: true })).toHaveCount(2);
    await distance.press("Home");
    await expect(drawing.getByText("3 m", { exact: true })).toBeVisible();
    await expect(drawing.getByText("36 lx", { exact: true })).toHaveCount(2);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".guide-section") {
      await captureStudyDiagram(page, drawing, info.outputPath("yanyana-olcum-konumlari-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: lightBeamDistanceExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const result = solution.locator(`figure[data-section-figure="${lightBeamExampleTitle}"]`).getByRole("img");
      await expect(result.getByText("9 lx", { exact: true })).toBeVisible();
      const parallelResult = solution.locator(`figure[data-section-figure="${lightParallelExampleTitle}"]`).getByRole("img");
      await expect(parallelResult.getByText("36 lx", { exact: true })).toHaveCount(2);
      await expect(solution).toContainText("paralel demetle 36 lx");
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
