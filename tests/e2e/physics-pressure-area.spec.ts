import { expect, test } from "@playwright/test";
import { fixedLoadAreaExampleTitle, haulTruckPhotoTitle, loadPressureTitle, pressureAreaToolTitle, snowshoePhotoTitle, snowshoePressureTitle, snowVehiclePhotoTitle } from "../../src/learning/areaPressure";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("kar ayakkabısı, palet ve küçük temas yüzeyleri çevrimdışı karşılaştırılır", async ({ page, context }, info) => {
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
    for (const [title, narrow, wide] of [
      [pressureAreaToolTitle, "Dar temas: 6.000 kPa. Geniş temas: 500 kPa.", "Dar temas: 6.000 kPa. Geniş temas: 1.200 kPa."],
      [snowshoePressureTitle, "Toplam temas alanı 0,025 m². Dik kuvvet 500 N. Ortalama basınç 20.000 Pa.", "Toplam temas alanı 0,1 m². Dik kuvvet 500 N. Ortalama basınç 5.000 Pa."],
      [loadPressureTitle, "Toplam temas alanı 0,2 m². Dik kuvvet 10.000 N. Ortalama basınç 50.000 Pa.", "Toplam temas alanı 0,5 m². Dik kuvvet 10.000 N. Ortalama basınç 20.000 Pa."],
    ]) {
      const scope = `${surface} > figure[data-section-figure="${title}"]`;
      const figure = page.locator(scope);
      await expect(figure.getByText(narrow, { exact: true })).toBeVisible();
      await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByText(wide, { exact: true })).toBeVisible();
      expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
      if (title === loadPressureTitle && surface === ".guide-section") {
        await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("genis-temas.png"));
      }
    }
    for (const [title, width, credit] of [
      [snowshoePhotoTitle, 469, /Willmcw/],
      [haulTruckPhotoTitle, 800, /René Engel/],
      [snowVehiclePhotoTitle, 799, /Melensdad/],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const photo = section.getByRole("figure", { name: title, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await expect(section.getByRole("link", { name: credit })).toBeVisible();
    }
    const example = page.locator(".worked-example").filter({ hasText: fixedLoadAreaExampleTitle });
    const exampleFigure = example.locator(`figure[data-section-figure="${loadPressureTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(exampleFigure.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(exampleFigure.getByRole("img")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
