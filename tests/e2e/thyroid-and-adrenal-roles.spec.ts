import { expect, test } from "@playwright/test";
import { adrenalAnatomyTitle, calcitoninTargetTitle, pthIntestinalTitle, thymusLocationTitle, thyroidLocationTitle } from "../../src/learning/thyroidLocationEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads thyroid, parathyroid, thymus and adrenal diagrams in both readers", async ({ page, context }, info) => {
  test.setTimeout(80_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, thyroid, pth, adrenal] of [
    [".guide-section", "lesson?id=endokrin-tiroit", "lesson?id=endokrin-paratiroit", "lesson?id=endokrin-bobrek-ustu"],
    [".cheat-section", "cheatsheets?topic=detail-293", "cheatsheets?topic=detail-294", "cheatsheets?topic=detail-295"],
  ]) {
    await page.goto(`./#/${thyroid}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const neckScope = `${surface} figure[data-section-figure="${thyroidLocationTitle}"]`;
    const neck = page.locator(neckScope);
    await expect(neck.getByRole("img")).toContainText("İki lobun bağlantısı");
    await neck.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(neck.getByRole("img")).toContainText("Paratiroit");
    await expect(neck).toContainText("tiroit loblarının arka yüzünde");
    expect(await page.evaluate(svgLayoutAudit, { scope: neckScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, neck.getByRole("img"), info.outputPath("paratiroit-arka-320.png"));
    const calcitonin = page.locator(`${surface} figure[data-section-figure="${calcitoninTargetTitle}"]`);
    await expect(calcitonin).toContainText("yüksek kan kalsiyumunu azaltmak");

    await page.goto(`./#/${pth}`);
    await expect(page.locator(neckScope)).toBeVisible();
    const intestine = page.locator(`${surface} figure[data-section-figure="${pthIntestinalTitle}"]`);
    await expect(intestine).toContainText("böbrekte aktif D oluşumu");
    await intestine.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(intestine).toContainText("Böbrek basamağı engelliyse");
    const thymusScope = `${surface} figure[data-section-figure="${thymusLocationTitle}"]`;
    const thymus = page.locator(thymusScope);
    await expect(thymus).toContainText("akciğerlerin arasında ve göğüs kemiğinin arkasındadır");
    await thymus.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(thymus).toContainText("Etkin timüs dokusu yaşla genellikle azalır");
    expect(await page.evaluate(svgLayoutAudit, { scope: thymusScope, figuresOnly: true })).toMatchObject({ issues: [] });

    await page.goto(`./#/${adrenal}`);
    const adrenalFigure = page.locator(`${surface} figure[data-section-figure="${adrenalAnatomyTitle}"]`).getByRole("img");
    await expect(adrenalFigure).toContainText("korteks: steroidler");
    await expect(adrenalFigure).toContainText("noradrenalin");
  }
  expect(learning(await storage(page))).toEqual(before);
});
