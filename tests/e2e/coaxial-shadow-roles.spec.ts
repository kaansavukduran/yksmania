import { expect, test } from "@playwright/test";
import { coaxialShadowExample, coaxialShadowExampleTitle, coaxialShadowTitle } from "../../src/learning/mebiCoaxialShadow";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes one distance at a time and follows the two concentric shadow boundaries offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=golge-yari-golge"],
    [".cheat-section", "cheatsheets?topic=detail-132"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${coaxialShadowTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: /Uzaklık değişiminin büyüklüğü/ });
    await expect(drawing.getByText("1,67 m", { exact: true })).toBeVisible();
    await expect(drawing.getByText("2,33 m", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(drawing.getByText("2 m", { exact: true })).toBeVisible();
    await expect(drawing.getByText("2,33 m", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await slider.press("End");
    await expect(drawing.getByText("1,67 m", { exact: true })).toBeVisible();
    await expect(drawing.getByText("5 m", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await slider.press("End");
    await expect(drawing.getByText("1,25 m", { exact: true })).toBeVisible();
    await expect(drawing.getByText("1,4 m", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await slider.press("End");
    await expect(drawing.getByText("2 m", { exact: true })).toBeVisible();
    await expect(drawing.getByText("3 m", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, drawing, info.outputPath("eseksenli-golge-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: coaxialShadowExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const fixed = solution.locator(`figure[data-section-figure="${coaxialShadowExampleTitle}"]`).getByRole("img");
      await expect(fixed.getByText("1,67 m", { exact: true })).toBeVisible();
      await expect(solution).toContainText("5/3 m");
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
