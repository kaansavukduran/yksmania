import { expect, test } from "@playwright/test";
import { mirrorSegmentExample, mirrorSegmentSolutionTitle, mirrorSegmentTitle } from "../../src/learning/mebiMirrorSegment";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("finds two virtual endpoints before joining the reflected segment offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=duzlem-ayna"],
    [".cheat-section", "cheatsheets?topic=detail-133"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${mirrorSegmentTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    await expect(diagram.getByText("A′", { exact: true })).toBeVisible();
    await expect(diagram.getByText("B′", { exact: true })).toHaveCount(0);
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(diagram.getByText("B′", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(diagram.getByText("Cisim 2,5 m", { exact: true })).toBeVisible();
    await expect(diagram.getByText("Görüntü 2,5 m", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, diagram, info.outputPath("aynaya-gore-simetrik-parca-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: mirrorSegmentExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const fixed = solution.locator(`figure[data-section-figure="${mirrorSegmentSolutionTitle}"]`).getByRole("img");
      await expect(fixed.getByText("Görüntü 2,5 m", { exact: true })).toBeVisible();
      await expect(solution).toContainText("1,5 m");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
