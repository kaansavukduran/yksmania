import { expect, test } from "@playwright/test";
import { visibleMirrorPhotoTitle } from "../../src/learning/mebiVisibleMirror";
import { mirrorUsesExample, mirrorUsesSolutionTitle, mirrorUsesTitle } from "../../src/learning/mebiMirrorUses";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares actual mirror uses in both readers offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${mirrorUsesTitle}"]`;
    const figure = page.locator(scope);
    const readout = figure.getByRole("listitem");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const slider = figure.getByRole("slider", { name: "Cismin aynaya uzaklığı" });
    await expect(figure.getByText("Yüz", { exact: true })).toBeVisible();
    await expect(readout.filter({ hasText: "1 cm’lik cisim 2 cm görünür." })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText("Diş", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(readout.filter({ hasText: "1 cm’lik cisim 5 cm görünür." })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("dis-aynasinda-buyutme.png"));
    await next.press("Enter");
    await expect(figure.getByText("Araç", { exact: true })).toBeVisible();
    // Moving to the third use keeps the same distance.
    await expect(slider).toHaveValue("8");
    await expect(readout.filter({ hasText: "1 cm’lik cisim 0,56 cm görünür." })).toBeVisible();
    await slider.press("Home");
    await expect(readout.filter({ hasText: "1 cm’lik cisim 0,83 cm görünür." })).toBeVisible();

    const photo = page.locator(surface).getByRole("button", { name: `${visibleMirrorPhotoTitle}: görseli büyüt`, exact: true });
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBe(960);
    await photo.press("Enter");
    await expect(page.getByRole("dialog", { name: visibleMirrorPhotoTitle, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: mirrorUsesExample.title });
      const solution = example.locator(".cheat-solution");
      const diagram = solution.locator(`figure[data-section-figure="${mirrorUsesSolutionTitle}"]`).getByRole("img");
      await expect(diagram).not.toBeVisible();
      await example.locator(":scope > summary").press("Enter");
      await solution.locator("summary").press("Enter");
      await expect(diagram).toBeVisible();
      await expect(solution).toContainText("2 cm");
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
