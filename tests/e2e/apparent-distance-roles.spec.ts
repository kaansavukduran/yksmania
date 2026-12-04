import { expect, test } from "@playwright/test";
import { apparentDistanceExample, apparentDistanceSolutionTitle, apparentDistanceTitle } from "../../src/learning/mebiApparentDistance";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the apparent distance with refraction direction and angle offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${apparentDistanceTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const reads = figure.getByRole("listitem");
    const input = figure.getByRole("slider", { name: /Cisim tarafındaki geliş açısı/ });
    await expect(reads.filter({ hasText: "görünen uzaklık 2,24 m" })).toBeVisible();
    await expect(reads.filter({ hasText: "yaklaşık sonucu 2,25 m" })).toBeVisible();
    await input.press("End");
    await expect(reads.filter({ hasText: "görünen uzaklık 2,05 m" })).toBeVisible();

    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await input.press("End");
    await expect(reads.filter({ hasText: "görünen uzaklık 4,19 m" })).toBeVisible();
    await expect(reads.filter({ hasText: "yaklaşık sonucu 4 m" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("sudan-havada-gorunen-320.png"));

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: apparentDistanceExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${apparentDistanceSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("2,25 m");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
