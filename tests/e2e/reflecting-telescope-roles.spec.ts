import { expect, test } from "@playwright/test";
import { telescopeMirrorExample, telescopeMirrorTitle, telescopePhotoTitle, telescopeSolutionTitle } from "../../src/learning/mebiReflectorTelescope";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("finds the side eyepiece and recomputes the folded focus offline in both readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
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
    const name = `${telescopePhotoTitle}: görseli büyüt`;
    const photoSection = page.locator(surface).filter({ has: page.getByRole("button", { name, exact: true }) });
    const photo = photoSection.getByRole("button", { name, exact: true });
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(960);
    await expect(photoSection.getByRole("link", { name: "CC BY 4.0", exact: true })).toBeVisible();
    await photo.press("Enter");
    await expect(page.getByRole("dialog", { name: telescopePhotoTitle, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();

    const scope = `${surface} figure[data-section-figure="${telescopeMirrorTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const readout = figure.getByRole("listitem");
    await expect(readout).toContainText("5 birim uzaktaki F odağına");
    await expect(readout.filter({ hasText: "Yan odak" })).toHaveCount(0);
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(readout.filter({ hasText: "Yan odak eksenden 2 birim uzakta." })).toBeVisible();
    await figure.getByRole("slider").press("End");
    await expect(readout.filter({ hasText: "Yan odak eksenden 3 birim uzakta." })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("teleskop-yan-odak.png"));

    const example = page.locator(".worked-example").filter({ hasText: telescopeMirrorExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${telescopeSolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Yan odak eksenden 2 birim uzakta." })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
