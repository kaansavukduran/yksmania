import { expect, test } from "@playwright/test";
import { lensRaysCases, lensRaysExample, lensRaysSolutionTitle, lensRaysTitle } from "../../src/learning/mebiLensRays";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads all eleven special lens paths from the real entry in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${lensRaysTitle}"]`;
    const figure = page.locator(scope);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [i, model] of lensRaysCases.entries()) {
      if (i) await next.press("Enter");
      const label = `${i + 1}/11 · ${model.label}`;
      await expect(figure.getByRole("group", { name: "Şekil adımları" }).getByText(label, { exact: true })).toBeVisible();
      await expect(figure.getByRole("listitem").filter({ hasText: model.observation })).toBeVisible();
      if (i === 8 && surface === ".guide-section") {
        await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("iki-2f-mercek-isini-320.png"));
      }
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: lensRaysExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${lensRaysSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("Merceğin solundaki 2F");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
