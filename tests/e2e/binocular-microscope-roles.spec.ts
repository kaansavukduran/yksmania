import { expect, test } from "@playwright/test";
import { microscopeHeadExample, microscopeHeadTitle, microscopePhotoTitle, microscopeSolutionTitle } from "../../src/learning/mebiBinocularMicroscope";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens a real microscope photo and traces both prisms and the worked example offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=prizmalar-renkler"],
    [".cheat-section", "cheatsheets?topic=detail-137"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const photo = page.locator(surface).getByRole("button", { name: `${microscopePhotoTitle}: görseli büyüt`, exact: true });
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight])).toEqual([500, 1075]);
    const photoSection = page.locator(surface).filter({ has: page.getByRole("button", { name: `${microscopePhotoTitle}: görseli büyüt`, exact: true }) });
    await expect(photoSection.getByRole("link", { name: "CC BY-SA 4.0", exact: true })).toBeVisible();
    await photo.press("Enter");
    const dialog = page.getByRole("dialog", { name: microscopePhotoTitle, exact: true });
    await expect(dialog.getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();

    const scope = `${surface} figure[data-section-figure="${microscopeHeadTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const readout = figure.getByRole("listitem");
    await expect(readout).toHaveCount(1);
    await expect(readout).toContainText("Örnekten gelen 100 birimlik demet");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(readout.filter({ hasText: "Sol göz merceğine 50 birim, sağ göz merceğine 50 birim" })).toBeVisible();
    await figure.getByRole("slider").press("End");
    await expect(readout.filter({ hasText: "Sol göz merceğine 20 birim, sağ göz merceğine 80 birim" })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("mikroskop-iki-kol.png"));

    const example = page.locator(".worked-example").filter({ hasText: microscopeHeadExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${microscopeSolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Sol göz merceğine 60 birim, sağ göz merceğine 40 birim" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
