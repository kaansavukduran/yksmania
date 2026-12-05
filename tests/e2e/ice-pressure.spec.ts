import { expect, test } from "@playwright/test";
import { icePressureExampleTitle, icePressureScaleTitle, snowFootprintPhotoTitle, snowyMountainPhotoTitle } from "../../src/learning/icePressureObservations";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("kar fotoğrafları ve erime grafiği iki okuyucuda çevrimdışı açılır", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=basinc"],
    [".cheat-section", "cheatsheets?topic=detail-125"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} > figure[data-section-figure="${icePressureScaleTitle}"]`;
    const graph = page.locator(scope);
    const pressure = graph.getByRole("slider", { name: "Ek basınç", exact: true });
    await expect(graph.getByText(/50 kPa.+−0,0037 °C/)).toBeVisible();
    await pressure.press("Home");
    await expect(graph.getByText(/0 kPa.+farkı 0 °C/)).toBeVisible();
    await pressure.press("End");
    await expect(graph.getByText(/100 kPa.+−0,0074 °C/)).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, graph.getByRole("img"), info.outputPath("erime-esigi.png"));

    for (const [title, credit] of [[snowyMountainPhotoTitle, /OlhaSolodenko/], [snowFootprintPhotoTitle, /Th\. Voekler/]] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const photo = section.getByRole("figure", { name: title, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(800);
      await expect(section.getByRole("link", { name: credit })).toBeVisible();
    }

    const example = page.locator(".worked-example").filter({ hasText: icePressureExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${icePressureScaleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
