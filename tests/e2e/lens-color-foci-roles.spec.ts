import { expect, test } from "@playwright/test";
import { lensColorsExample, lensColorsSolutionTitle, lensColorsTitle } from "../../src/learning/mebiLensColors";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";
import { setThemePreference } from "./helpers/theme";

test("keeps the red and violet foci distinct in the lesson and sheet offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${lensColorsTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByRole("listitem").filter({ hasText: "Kırmızı ışığın odak uzaklığı 12 cm" })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByRole("listitem").filter({ hasText: "Mor ışığın odak uzaklığı 10,71 cm" })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByRole("listitem").filter({ hasText: "İki odak arası 1,29 cm" })).toBeVisible();
    await expect(diagram.locator(".sf-b .sf-stroke").first()).toHaveCSS("stroke", "rgb(99, 61, 151)");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("mor-kirmizi-odak-320.png"));

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: lensColorsExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${lensColorsSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("1,29 cm");
    }
  }

  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  await page.goto("./#/lesson?id=mercekler");
  const diagram = page.locator(`.guide-section figure[data-section-figure="${lensColorsTitle}"]`);
  await diagram.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(diagram.getByRole("img").locator(".sf-b .sf-stroke").first()).toHaveCSS("stroke", "rgb(214, 184, 255)");
  expect(learning(await storage(page))).toEqual(before);
});
