import { expect, test } from "@playwright/test";
import { crookesExample, crookesExampleTitle, crookesPhotoTitle, crookesTitle } from "../../src/learning/mebiCrookesRadiometer";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes the gas effect from the observed radiometer offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${crookesTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Gösterim adımı", exact: true });
    await slider.press("End");
    await expect(drawing.getByText("Şemadaki dönme: 80°", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await slider.press("End");
    await expect(drawing.getByText("Şemadaki dönme: 0°", { exact: true })).toBeVisible();
    await expect(figure.getByText(/gazın oluşturduğu dönme etkisi çok zayıflar/i)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const photoLabel = `${crookesPhotoTitle}: görseli büyüt`;
    const attribution = page.locator(surface).filter({ has: page.getByRole("button", { name: photoLabel, exact: true }) });
    const photo = attribution.getByRole("button", { name: photoLabel, exact: true });
    await expect.poll(() => photo.getByRole("img").evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(404);
    await expect(attribution.getByRole("link", { name: "CC BY-SA 3.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-sa/3.0/");
    await photo.press("Enter");
    const dialog = page.getByRole("dialog", { name: crookesPhotoTitle, exact: true });
    await expect(dialog.getByRole("img")).toHaveAccessibleName(/ince bir mil/);
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();

    if (surface === ".guide-section") {
      await captureStudyDiagram(page, drawing, info.outputPath("crookes-gaz-etkisi-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: crookesExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const result = solution.locator(`figure[data-section-figure="${crookesExampleTitle}"]`).getByRole("img");
      await expect(result.getByText("Gaz çok az", { exact: true })).toBeVisible();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
