import { expect, test } from "@playwright/test";
import { opposedMagnetExampleTitle, opposedMagnetTitle } from "../../src/learning/opposedMagnetFields";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("karşılıklı mıknatıslarda alan yönü ve kuvveti iki çevrimdışı okuyucuda ayırır", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=miknatislar-ve-manyetik-alan"],
    [".cheat-section", "cheatsheets?topic=detail-124"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${opposedMagnetTitle}"]`;
    const figure = page.locator(scope);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const graphic = figure.getByRole("img");
    await expect(graphic.getByText("K", { exact: true })).toBeVisible();
    await expect(figure.getByText(/iki N ile iki S ayırt edilemez/)).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText("K ve L N. Dış çizgiler bu uçlardan çıkar.", { exact: true })).toBeVisible();
    const position = figure.getByRole("slider", { name: "P’nin orta noktaya göre konumu", exact: true });
    await position.press("ArrowLeft");
    await position.press("ArrowLeft");
    await expect(figure.getByText("Tam ortadaki P’de toplam B sıfır.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText("K ve L S. Dış çizgiler bu uçlara girer.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText("K, N. L, S. Dış çizgiler aralıkta soldan sağa yönelir.", { exact: true })).toBeVisible();
    await expect(figure.getByText("Tam ortadaki P’de toplam B sıfır.", { exact: true })).toHaveCount(0);
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: opposedMagnetExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${opposedMagnetExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText("P’deki toplam alan sıfır olsa da iki mıknatıs birbirini iter.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("b-sifir-kuvvet-var.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
