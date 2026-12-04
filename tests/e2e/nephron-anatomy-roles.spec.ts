import { expect, test } from "@playwright/test";
import { glomerulusPathsTitle, nephronOutlineTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows the nephron and the glomerular fluid route offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=nefron-isleyisi"],
    [".cheat-section", "cheatsheets?topic=detail-320"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const outlineScope = `${surface} figure[data-section-figure="${nephronOutlineTitle}"]`;
    const outline = page.locator(outlineScope);
    const next = outline.getByRole("button", { name: "İleri", exact: true });
    await expect(outline.getByRole("img").getByText("Korteks", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(outline.getByText(/Henle kulpu medullaya inip kortekse döner/)).toBeVisible();
    await next.press("Enter");
    await expect(outline.getByText(/farklı nefronlardan sıvı gelebilir/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: outlineScope, figuresOnly: true })).toMatchObject({ issues: [] });

    const glomerulusScope = `${surface} figure[data-section-figure="${glomerulusPathsTitle}"]`;
    const glomerulus = page.locator(glomerulusScope);
    const svg = glomerulus.getByRole("img");
    await expect(svg.getByText("Getirici", { exact: true })).toBeVisible();
    await expect(svg.getByText("Götürücü", { exact: true })).toBeVisible();
    await expect(svg.getByText("Süzüntü", { exact: true })).toHaveCount(0);
    await glomerulus.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(svg.getByText("Süzüntü", { exact: true })).toBeVisible();
    await expect(glomerulus.getByText(/Süzüntü proksimal tüpe ilerler/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: glomerulusScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath("glomerulus-suzuntu-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
