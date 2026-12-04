import { expect, test } from "@playwright/test";
import { lensPowerExample, lensPowerSolutionTitle, lensPowerTitle } from "../../src/learning/mebiLensPower";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the focal length and behavior of one lens in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=mercekler"],
    [".cheat-section", "cheatsheets?topic=detail-136"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${lensPowerTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const readings = figure.getByRole("listitem");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const input = figure.getByRole("slider", { name: /Eğrilik yarıçapı/ });
    await expect(diagram.getByText("Odak uzaklığı: 12 cm", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(diagram.getByText("Odak uzaklığı: 24 cm", { exact: true })).toBeVisible();
    await input.press("End");
    await expect(diagram.getByText("Odak uzaklığı: 32 cm", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(readings.filter({ hasText: "Sonlu odak yok" })).toBeVisible();
    await next.press("Enter");
    await expect(readings.filter({ hasText: "Geri uzantılar öndeki sanal odakta" })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("ince-kenarli-mercek-uzantisi-320.png"));
    await next.press("Enter");
    await expect(diagram.getByText("Kalın kenarlı mercek", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: lensPowerExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${lensPowerSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("24 cm");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
