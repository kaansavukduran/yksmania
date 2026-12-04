import { expect, test } from "@playwright/test";
import { baseIsolationExample, baseIsolationExampleTitle, baseIsolationPhotoTitle, baseIsolationStages, baseIsolationTitle } from "../../src/learning/mebiBaseIsolation";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares two base connections and opens a licensed real isolator offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=ses-deprem-dalgalari"],
    [".cheat-section", "cheatsheets?topic=detail-130"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${baseIsolationTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    for (const [index, stage] of baseIsolationStages.entries()) {
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
      await expect(diagram.getByText(stage.label, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: false })).toMatchObject({ issues: [] });
      if (index < 2) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    const photoButton = page.getByRole("button", { name: `${baseIsolationPhotoTitle}: görseli büyüt`, exact: true });
    const attribution = page.locator(surface).filter({ has: photoButton });
    const photo = attribution.getByRole("button", { name: `${baseIsolationPhotoTitle}: görseli büyüt`, exact: true });
    await expect.poll(() => photo.getByRole("img").evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(1600);
    await expect(attribution.getByRole("link", { name: "CC BY-SA 4.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-sa/4.0/");
    await expect(attribution.getByRole("link", { name: /Keithalanporter/ })).toBeVisible();
    await photo.press("Enter");
    const dialog = page.getByRole("dialog", { name: baseIsolationPhotoTitle, exact: true });
    await expect(dialog.getByRole("img")).toHaveAccessibleName(/mavi çelik plakaların arasında/);
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, diagram, info.outputPath("zemin-ve-izolator-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: baseIsolationExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const result = solution.locator(`figure[data-section-figure="${baseIsolationExampleTitle}"]`).getByRole("img");
      await expect(result.getByText("Temel sağa gider", { exact: true })).toBeVisible();
      await expect(solution).toContainText("Büyüklük değişmez");
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
