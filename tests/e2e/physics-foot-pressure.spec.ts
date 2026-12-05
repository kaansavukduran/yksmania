import { expect, test } from "@playwright/test";
import { footPressureExampleTitle, footPressureTitle, pressureFeetPhotos } from "../../src/learning/footPressure";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("tek ayak temasına geçiş ve iki gerçek ayak fotoğrafı çevrimdışı açılır", async ({ page, context }, info) => {
  test.setTimeout(100_000);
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
    const scope = `${surface} > figure[data-section-figure="${footPressureTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByText("2 ayak zeminde. Dik kuvvet 600 N. Toplam temas alanı 0,024 m². Ortalama basınç 25.000 Pa.", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByText("1 ayak zeminde. Dik kuvvet 600 N. Toplam temas alanı 0,012 m². Ortalama basınç 50.000 Pa.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("tek-ayak.png"));
    await figure.getByRole("slider", { name: "Bir tabanın temas alanı", exact: true }).press("Home");
    await expect(figure.getByText("1 ayak zeminde. Dik kuvvet 600 N. Toplam temas alanı 0,006 m². Ortalama basınç 100.000 Pa.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    for (const [meta, width] of [[pressureFeetPhotos.mallard, 800], [pressureFeetPhotos.chicken, 533]] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: meta.title, exact: true }) });
      const photo = section.getByRole("figure", { name: meta.title, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await expect(section.getByRole("link", { name: meta.credit, exact: true })).toHaveAttribute("href", meta.url);
      await expect(section.getByRole("link", { name: meta.licence.label, exact: true })).toHaveAttribute("href", meta.licence.url);
    }
    const example = page.locator(".worked-example").filter({ hasText: footPressureExampleTitle });
    const solution = example.locator(`figure[data-section-figure="${footPressureExampleTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
