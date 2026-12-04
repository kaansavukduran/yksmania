import { expect, test } from "@playwright/test";
import { reflectedVisibilityCases, reflectedVisibilityExample, reflectedVisibilityExampleTitle, reflectedVisibilityTitle } from "../../src/learning/mebiReflectedVisibility";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("separates illuminating the ball from seeing it in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${reflectedVisibilityTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    for (const [index, state] of reflectedVisibilityCases.entries()) {
      await expect(diagram.getByText(state.result, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: false })).toMatchObject({ issues: [] });
      if (surface === ".guide-section" && state.obstacle) {
        await captureStudyDiagram(page, diagram, info.outputPath("top-aydinlik-yol-kapali-320.png"));
      }
      if (index < reflectedVisibilityCases.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: reflectedVisibilityExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const fixed = solution.locator(`figure[data-section-figure="${reflectedVisibilityExampleTitle}"]`).getByRole("img");
      await expect(fixed.getByText("Opak levha", { exact: true })).toBeVisible();
      await expect(fixed.getByText("Gözün yolu kapalı", { exact: true })).toBeVisible();
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
