import { expect, test } from "@playwright/test";
import { spoonPhotoTitle, spoonRefractionExample, spoonRefractionSolutionTitle, spoonRefractionTitle } from "../../src/learning/mebiSpoonRefraction";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the observed spoon and changes apparent depth offline in both readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=isigin-kirilmasi"],
    [".cheat-section", "cheatsheets?topic=detail-135"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const photo = page.locator(surface).getByRole("button", { name: `${spoonPhotoTitle}: görseli büyüt`, exact: true });
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(960);
    await photo.press("Enter");
    const dialog = page.getByRole("dialog", { name: spoonPhotoTitle, exact: true });
    await expect(dialog.getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();

    const scope = `${surface} figure[data-section-figure="${spoonRefractionTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Su içindeki geliş açısı" });
    const readout = figure.getByRole("listitem");
    await slider.press("Home");
    await expect(readout.filter({ hasText: "Görünür derinlik: 6 cm." })).toBeVisible();
    const near = await drawing.innerHTML();
    await slider.press("End");
    await expect(slider).toHaveValue("31");
    await expect(readout.filter({ hasText: "Gerçek derinlik: 8 cm." })).toBeVisible();
    await expect(readout.filter({ hasText: "Görünür derinlik: 5,09 cm." })).toBeVisible();
    expect(await drawing.innerHTML()).not.toBe(near);
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("kasigin-gercek-ve-gorunen-ucu.png"));

    const example = page.locator(".worked-example").filter({ hasText: spoonRefractionExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${spoonRefractionSolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Görünür derinlik: 6 cm." })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
