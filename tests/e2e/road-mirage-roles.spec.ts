import { expect, test } from "@playwright/test";
import { roadMirageExample, roadMiragePhotoTitle, roadMirageSolutionTitle, roadMirageTitle } from "../../src/learning/mebiRoadMirage";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes a turning ray from the apparent reflection along a hot road offline", async ({ page, context }, info) => {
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
    const photo = page.locator(surface).getByRole("button", { name: `${roadMiragePhotoTitle}: görseli büyüt`, exact: true });
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(428);
    await photo.press("Enter");
    await expect(page.getByRole("dialog", { name: roadMiragePhotoTitle, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();

    const scope = `${surface} figure[data-section-figure="${roadMirageTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const readout = figure.getByRole("listitem");
    await expect(readout.filter({ hasText: "gözden 212,2 m ileride" })).toBeVisible();
    const apparent = readout.filter({ hasText: "Düz geri uzantı yol düzeyine" });
    await expect(apparent).not.toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(apparent).toContainText("125,7 m");
    await figure.getByRole("slider").press("End");
    await expect(apparent).toContainText("102,7 m");
    await expect(readout.filter({ hasText: "yolun 0,25 m üstünde ve gözden 173,2 m" })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("sicak-yolda-egri-isin-ve-uzanti.png"));

    const example = page.locator(".worked-example").filter({ hasText: roadMirageExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${roadMirageSolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "125,7 m" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
