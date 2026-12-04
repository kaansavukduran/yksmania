import { expect, test } from "@playwright/test";
import { sphericalApertureExample, sphericalApertureSolutionTitle, sphericalApertureTitle } from "../../src/learning/mebiSphericalAperture";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows parallel rays or their extensions on both spherical mirrors offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=kuresel-aynalar"],
    [".cheat-section", "cheatsheets?topic=detail-134"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${sphericalApertureTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: /Işının eksenden uzaklığı/ });
    await expect(diagram.getByText("Çukur ayna", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: /Aynanın önü.*4,97 cm/ })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByRole("listitem").filter({ hasText: /Aynanın önü.*3,75 cm/ })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(diagram.getByText("Tümsek ayna", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByRole("listitem").filter({ hasText: /Aynanın arkası.*Kesikli geri uzantılar.*3,75 cm/ })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("tumsek-ayna-uzantilari-320.png"));
    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: sphericalApertureExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${sphericalApertureSolutionTitle}"]`)).toContainText("4,97 cm");
      await expect(solution).toContainText("yaklaşık 5 cm");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
