import { expect, test } from "@playwright/test";
import { waterGlintExample, waterGlintPhotoTitle, waterGlintSolutionTitle, waterGlintTitle } from "../../src/learning/mebiWaterGlint";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares real sunlight on waves and the normal-based drawing offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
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
    const name = `${waterGlintPhotoTitle}: görseli büyüt`;
    const photoSection = page.locator(surface).filter({ has: page.getByRole("button", { name, exact: true }) });
    const photo = photoSection.getByRole("button", { name, exact: true });
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight])).toEqual([960, 541]);
    await expect(photoSection.getByRole("link", { name: "CC0 1.0", exact: true })).toBeVisible();
    await photo.press("Enter");
    await expect(page.getByRole("dialog", { name: waterGlintPhotoTitle, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();

    const scope = `${surface} figure[data-section-figure="${waterGlintTitle}"]`;
    const figure = page.locator(scope);
    const readout = figure.getByRole("listitem");
    await expect(readout.filter({ hasText: "yön aralığı 0°" })).toBeVisible();
    await expect(readout.filter({ hasText: "ışınlar paraleldir" })).toBeVisible();
    const picture = figure.getByRole("img");
    const flat = await picture.innerHTML();
    await figure.getByRole("slider").press("End");
    await expect(readout.filter({ hasText: "yön aralığı 66,5°" })).toBeVisible();
    await expect.poll(() => picture.innerHTML()).not.toEqual(flat);
    if (surface === ".guide-section") await captureStudyDiagram(page, picture, info.outputPath("denizde-yerel-normal.png"));

    const example = page.locator(".worked-example").filter({ hasText: waterGlintExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${waterGlintSolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Düşeyin sağında 8°." })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
