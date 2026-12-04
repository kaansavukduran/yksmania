import { expect, test } from "@playwright/test";
import { opticalMaterialCases, opticalMaterialExample, opticalMaterialExampleTitle, opticalMaterialPhotoTitles, opticalMaterialTitle } from "../../src/learning/mebiOpticalMaterials";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares transparent, translucent and opaque materials with real observations offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=golge-yari-golge"],
    [".cheat-section", "cheatsheets?topic=detail-132"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${opticalMaterialTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    for (const [index, sample] of opticalMaterialCases.entries()) {
      await expect(diagram.getByText(sample.output, { exact: true })).toBeVisible();
      await expect(figure.getByText(sample.detail, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: false })).toMatchObject({ issues: [] });
      if (surface === ".guide-section" && index === 1) {
        await captureStudyDiagram(page, diagram, info.outputPath("buzlu-cam-isinlari-320.png"));
      }
      if (index < 2) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    for (const title of opticalMaterialPhotoTitles) {
      const photo = page.locator(surface).getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(960);
      await photo.press("Enter");
      await expect(page.getByRole("dialog", { name: title, exact: true }).getByRole("img")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(photo).toBeFocused();
    }
    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: opticalMaterialExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const result = solution.locator(`figure[data-section-figure="${opticalMaterialExampleTitle}"]`);
      await expect(result.getByRole("img").getByText("Işık var, ayrıntı bulanık", { exact: true })).toBeVisible();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
