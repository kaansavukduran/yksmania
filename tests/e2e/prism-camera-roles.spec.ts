import { expect, test } from "@playwright/test";
import { prismCameraExample, prismCameraSolutionTitle, prismCameraTitle } from "../../src/learning/mebiPrismCamera";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("switches from an optical viewfinder to an exposed sensor offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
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
    const scope = `${surface} figure[data-section-figure="${prismCameraTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const readout = figure.getByRole("listitem");
    await expect(readout.filter({ hasText: "prizmadaki iki kaplı yüzeyden optik vizöre döner" })).toBeVisible();
    await expect(drawing.getByText("Perde kapalı", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("vizorde-isik.png"));
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(readout.filter({ hasText: "Işık algılayıcıya gidiyor." })).toBeVisible();
    await expect(drawing.getByText("Perde açık", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("algilayiciya-isik.png"));

    const example = page.locator(".worked-example").filter({ hasText: prismCameraExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${prismCameraSolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Optik vizörün ışık yolu kesildi." })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
