import { expect, test } from "@playwright/test";
import { materialAppleTitle, materialColorExample, materialColorSolutionTitle, materialColorTitle, materialLeafTitle } from "../../src/learning/mebiMaterialColor";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares leaf, apple and cards with the same light input offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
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
    for (const [title, width] of [[materialLeafTitle, 880], [materialAppleTitle, 710]] as const) {
      const photo = page.locator(surface).getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await photo.scrollIntoViewIfNeeded();
      await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await photo.press("Enter");
      await expect(page.getByRole("dialog", { name: title, exact: true }).getByRole("img")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(photo).toBeFocused();
    }

    const scope = `${surface} figure[data-section-figure="${materialColorTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const readout = figure.getByRole("listitem");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(readout.filter({ hasText: "85 birim döner." })).toHaveCount(3);
    await next.press("Enter");
    await expect(readout.filter({ hasText: "5 birim döner." })).toHaveCount(3);
    await next.press("Enter");
    await expect(readout.filter({ hasText: "35 birim döner." })).toBeVisible();
    await figure.getByRole("slider").press("Home");
    await expect(readout.filter({ hasText: "9 birim döner." })).toBeVisible();
    await expect(readout.filter({ hasText: /^(Yeşil|Mavi): 0 birim gelir\./ })).toHaveCount(2);
    await expect(readout.filter({ hasText: /^Kırmızı: 100 birim gelir\./ })).toBeVisible();
    await next.press("Enter");
    await expect(readout.filter({ hasText: "55 birim döner." })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("kirmizi-isik-elma-kabugu.png"));

    const example = page.locator(".worked-example").filter({ hasText: materialColorExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${materialColorSolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Yaprak 9 birim, elma 55 birim" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
