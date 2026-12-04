import { expect, test } from "@playwright/test";
import { reflectionWavefrontExample, reflectionWavefrontPhotoTitle, reflectionWavefrontSolutionTitle, reflectionWavefrontTitle } from "../../src/learning/mebiReflectionWavefront";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares a reflected light ray and water wavefronts with an observation offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${reflectionWavefrontTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: /Gelme açısı/ });
    await expect(drawing.getByText("Işık ışını", { exact: true })).toBeVisible();
    await slider.press("Home");
    await expect(drawing.getByText("Yansıma 0°", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(drawing.getByText("Yansıma 70°", { exact: true })).toBeVisible();
    for (const label of ["Gelen su dalgası", "Yansıyan su dalgası"]) {
      await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await slider.press("End");
      await expect(drawing.getByText(label, { exact: true })).toBeVisible();
      await expect(drawing.getByText("Gelme 70°", { exact: true })).toBeVisible();
      await expect(drawing.getByText("Yansıma 70°", { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: false })).toMatchObject({ issues: [] });
    }
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("yansiyan-su-cephesi-320.png"));
    const photo = page.locator(surface).getByRole("button", { name: `${reflectionWavefrontPhotoTitle}: görseli büyüt`, exact: true });
    await expect.poll(() => photo.getByRole("img").evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(960);
    await photo.press("Enter");
    await expect(page.getByRole("dialog", { name: reflectionWavefrontPhotoTitle, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();
    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: reflectionWavefrontExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const fixed = solution.locator(`figure[data-section-figure="${reflectionWavefrontSolutionTitle}"]`).getByRole("img");
      await expect(fixed.getByText("Yansıma 30°", { exact: true })).toBeVisible();
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
