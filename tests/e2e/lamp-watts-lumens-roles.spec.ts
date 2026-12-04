import { expect, test } from "@playwright/test";
import { lampPhotometryExample, lampPhotometryExampleTitle, lampPhotometryTitle } from "../../src/learning/mebiLampPhotometry";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares watts and lumens on separate scales in both readers offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${lampPhotometryTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    await expect(drawing.getByText("6 W", { exact: true })).toHaveCount(2);
    await expect(drawing.getByText("360 lm", { exact: true })).toBeVisible();
    await expect(drawing.getByText("600 lm", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(drawing.getByText("800 lm", { exact: true })).toHaveCount(2);
    await expect(drawing.getByText("60 W", { exact: true })).toBeVisible();
    await expect(drawing.getByText("8 W", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, drawing, info.outputPath("lamba-etiketleri-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: lampPhotometryExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const result = solution.locator(`figure[data-section-figure="${lampPhotometryExampleTitle}"]`).getByRole("img");
      await expect(result.getByText("360 lm", { exact: true })).toBeVisible();
      await expect(result.getByText("600 lm", { exact: true })).toBeVisible();
      await expect(solution).toContainText("240 lm");
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
