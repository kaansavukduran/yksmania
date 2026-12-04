import { expect, test } from "@playwright/test";
import { sphereRefractionExample, sphereRefractionSolutionTitle, sphereRefractionTitle } from "../../src/learning/mebiGlassSphere";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows glass sphere entry and exit normals in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${sphereRefractionTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const reads = figure.getByRole("listitem");
    await expect(reads.filter({ hasText: "Işın iki yüzeye de dik gelir" })).toBeVisible();
    await figure.getByRole("slider", { name: /merkez hizasından uzaklığı/ }).press("End");
    await expect(reads.filter({ hasText: "Havadan cama: 36,9° → 23,6°. Camdan havaya: 23,6° → 36,9°" })).toBeVisible();
    await expect(diagram.getByText("Cam", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("cam-kure-iki-normal-320.png"));

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: sphereRefractionExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${sphereRefractionSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("i₂ = r₂ = 0°");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
