import { expect, test } from "@playwright/test";
import { canaryPitchPhotoTitle, lionPitchPhotoTitle, pitchExampleTitle, soundPitchTitle } from "../../src/learning/soundPitchObservation";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("pes ve tiz ses aynı zaman ölçeğinde çevrimdışı karşılaştırılır", async ({ page, context }, info) => {
  test.setTimeout(120_000);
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
    const scope = `${surface} > figure[data-section-figure="${soundPitchTitle}"]`;
    const graph = page.locator(scope);
    const control = graph.getByRole("slider", { name: "İkinci sesin frekansı", exact: true });
    await expect(graph.getByText("Birinci ses 4 tam titreşim. İkinci ses 8 tam titreşim.", { exact: true })).toBeVisible();
    await control.press("Home");
    await expect(graph.getByText(/İkinci ses 4 tam titreşim/)).toBeVisible();
    await control.press("End");
    await expect(graph.getByText(/İkinci ses 10 tam titreşim/)).toBeVisible();
    await expect(graph.getByText("İkinci sesin periyodu 2 ms.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, graph.getByRole("img"), info.outputPath("es-sureli-titresim.png"));

    for (const [title, width, credit] of [[lionPitchPhotoTitle, 800, /A\. Bailey/], [canaryPitchPhotoTitle, 787, /YavBav09/]] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const photo = section.getByRole("figure", { name: title, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(width);
      await expect(section.getByRole("link", { name: credit })).toBeVisible();
    }

    const example = page.locator(".worked-example").filter({ hasText: pitchExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const answerFigure = example.locator(`figure[data-section-figure="${soundPitchTitle}"]`);
    await expect(answerFigure.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(answerFigure.getByRole("img")).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
