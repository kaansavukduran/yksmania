import { expect, test } from "@playwright/test";
import {
  roomReflectionExampleTitle, roomReflectionTitle, selimiyeDomePhotoTitle,
  tacomaCollapsePhotoTitle, tacomaTwistingPhotoTitle,
} from "../../src/learning/mebiAcousticObservations";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("arşiv kareleri, kubbe ve ilk ses yansıması çevrimdışı açılır", async ({ context, page }, info) => {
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

    for (const [title, width, credit] of [
      [tacomaTwistingPhotoTitle, 629, /Barney Elliot/],
      [tacomaCollapsePhotoTitle, 820, /Barney Elliot/],
      [selimiyeDomePhotoTitle, 850, /Tarık Kaan Muslu/],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const photo = section.getByRole("figure", { name: title, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(width);
      await expect(section.getByRole("link", { name: credit })).toBeVisible();
    }

    const scope = `${surface} > figure[data-section-figure="${roomReflectionTitle}"]`;
    const graph = page.locator(scope);
    const chart = graph.getByRole("img");
    const wall = graph.getByRole("slider", { name: "Duvara dik uzaklık", exact: true });
    await expect(chart.getByText("Gecikme 9,4 ms", { exact: true })).toBeVisible();
    await wall.press("End");
    await expect(chart.getByText("Gecikme 36,4 ms", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, chart, info.outputPath("duvar-yansimasi.png"));

    const example = page.locator(".worked-example").filter({ hasText: roomReflectionExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const answerFigure = example.locator(`figure[data-section-figure="${roomReflectionTitle}"]`).getByRole("img");
    await expect(answerFigure).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(answerFigure.getByText("Gecikme 9,4 ms", { exact: true })).toBeVisible();
  }

  expect(learning(await storage(page))).toEqual(before);
});
