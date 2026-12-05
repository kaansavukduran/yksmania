import { expect, test } from "@playwright/test";
import { airInstrumentPhotoTitle, depthInstrumentExampleTitle, measurementInstrumentsTitle, mountainInstrumentPhotoTitle, waterInstrumentPhotoTitle } from "../../src/learning/pressureInstruments";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("altimetre ve derinlik araçları çevrimdışı açılır ve su basıncı ölçülür", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=basinc"],
    [".cheat-section", "cheatsheets?topic=detail-125"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} > figure[data-section-figure="${measurementInstrumentsTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByText("Hava örnekleri: 0 m’de 760 mmHg, 1.500 m’de 650 mmHg.", { exact: true })).toBeVisible();
    await expect(figure.getByText("Tatlı suda 12 m derinlik: 120 kPa su katkısı. 100 kPa yüzey basıncıyla toplam 220 kPa.", { exact: true })).toBeVisible();
    const slider = figure.getByRole("slider", { name: "Su derinliği", exact: true });
    await slider.press("Home");
    await expect(figure.getByText("Tatlı suda 0 m derinlik: 0 kPa su katkısı. 100 kPa yüzey basıncıyla toplam 100 kPa.", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByText("Tatlı suda 24 m derinlik: 240 kPa su katkısı. 100 kPa yüzey basıncıyla toplam 340 kPa.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("hava-su-olcumu.png"));

    for (const [title, width, credit] of [
      [airInstrumentPhotoTitle, 800, /CambridgeBayWeather/],
      [mountainInstrumentPhotoTitle, 748, /Caseman/],
      [waterInstrumentPhotoTitle, 250, /Mark\.murphy/],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const photo = section.getByRole("figure", { name: title, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await expect(section.getByRole("link", { name: credit })).toBeVisible();
    }
    const example = page.locator(".worked-example").filter({ hasText: depthInstrumentExampleTitle });
    const solution = example.locator(`figure[data-section-figure="${measurementInstrumentsTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
