import { expect, test } from "@playwright/test";
import { soundStringControlsTitle, soundStringExample, soundStringExampleTitle } from "../../src/learning/mebiSoundStringControls";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("isolates string radius, tension and length in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=ses-deprem-dalgalari"],
    [".cheat-section", "cheatsheets?topic=detail-130"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${soundStringControlsTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const ratio = figure.getByRole("slider", { name: "Seçilen değişimin oranı", exact: true });
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByText(/B teli\. Yarıçap 0,4 mm, boy 0,5 m, gerilim 10 N/)).toBeVisible();
    await expect(diagram.getByText("50 Hz", { exact: true })).toBeVisible();
    await next.press("Enter");
    await ratio.press("End");
    await expect(figure.getByText(/B teli\. Yarıçap 0,2 mm, boy 0,5 m, gerilim 40 N/)).toBeVisible();
    await expect(diagram.getByText("200 Hz", { exact: true })).toBeVisible();
    await next.press("Enter");
    await ratio.press("Home");
    await ratio.press("ArrowRight");
    await expect(figure.getByText(/B teli\. Yarıçap 0,2 mm, boy 0,25 m, gerilim 10 N\. Dalga sürati 100 m\/s/)).toBeVisible();
    await expect(diagram.getByText("200 Hz", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".guide-section") {
      await captureStudyDiagram(page, diagram, info.outputPath("iki-telin-boyu-ve-frekansi-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: soundStringExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const solved = solution.locator(`figure[data-section-figure="${soundStringExampleTitle}"]`).getByRole("img");
      await expect(solved.getByText("100 Hz", { exact: true })).toBeVisible();
      await expect(solved.getByText("50 Hz", { exact: true })).toBeVisible();
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
