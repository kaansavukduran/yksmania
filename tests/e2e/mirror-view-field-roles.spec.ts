import { expect, test } from "@playwright/test";
import { mirrorViewFieldExample, mirrorViewFieldSolutionTitle, mirrorViewFieldTitle } from "../../src/learning/mebiMirrorViewField";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("uses three mirror methods to identify the same visible wall interval offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${mirrorViewFieldTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: /Gözün aynaya uzaklığı/ });
    await expect(diagram.getByText("Görünen aralık 5,2 m", { exact: true })).toBeVisible();

    for (const [index, method] of ["Yansıyan ışınlar", "Sanal gözden çiz", "Uçlara normal çiz"].entries()) {
      await expect(diagram.getByText(method, { exact: true })).toBeVisible();
      await slider.press("Home");
      await expect(diagram.getByText("Görünen aralık 13,2 m", { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: false })).toMatchObject({ issues: [] });
      await slider.press("End");
      await expect(diagram.getByText("Görünen aralık 3,2 m", { exact: true })).toBeVisible();
      if (surface === ".guide-section" && index === 1) {
        await captureStudyDiagram(page, diagram, info.outputPath("sanal-goz-duvar-320.png"));
      }
      if (index < 2) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: mirrorViewFieldExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const fixed = solution.locator(`figure[data-section-figure="${mirrorViewFieldSolutionTitle}"]`).getByRole("img");
      await expect(fixed.getByText("Görünen aralık 5,2 m", { exact: true })).toBeVisible();
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
