import { expect, test } from "@playwright/test";
import { criticalFourExample, criticalFourSolutionTitle, criticalFourTitle } from "../../src/learning/mebiCriticalFour";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("shows the exact critical path and total reflection in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${criticalFourTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(diagram.getByText("Kırılma 0°", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(diagram.getByText("Kırılma 48,6°", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(diagram.getByText("Kırılma 90°", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("yuzey-boyunca-sinir-isini-320.png"));
    await next.press("Enter");
    await expect(diagram.getByText("Yansıma 50°", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Camda tam yansır" })).toBeVisible();
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: criticalFourTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: criticalFourExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${criticalFourSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("41,8°");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
