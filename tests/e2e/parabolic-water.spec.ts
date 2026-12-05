import { expect, test } from "@playwright/test";
import { parabolicWaterExampleTitle, parabolicWaterTitle } from "../../src/learning/parabolicWater";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("parabolün odağı ve eşit yolları ders ile Kopya Kağıdı’nda birlikte değişir", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=su-dalgalari"],
    [".cheat-section", "cheatsheets?topic=detail-129"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} > figure[data-section-figure="${parabolicWaterTitle}"]`;
    const figure = page.locator(scope);
    const svg = figure.getByRole("img");
    const control = figure.getByRole("slider", { name: "Odak uzaklığı", exact: true });
    await expect(figure.getByText("Odak uzaklığı 2 cm. Eksen ve kenar yolu 7 cm.", { exact: true })).toBeVisible();
    const beforeSvg = await svg.innerHTML();
    await control.press("End");
    await expect(figure.getByText("Odak uzaklığı 3 cm. Eksen ve kenar yolu 8 cm.", { exact: true })).toBeVisible();
    expect(await svg.innerHTML()).not.toBe(beforeSvg);
    await control.press("Home");
    await expect(figure.getByText("Odak uzaklığı 1,5 cm. Eksen ve kenar yolu 6,5 cm.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath("parabol-ve-ortak-odak.png"));

    const example = page.locator(".worked-example").filter({ hasText: parabolicWaterExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const answerFigure = example.locator(`figure[data-section-figure="${parabolicWaterTitle}"]`);
    await expect(answerFigure.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(answerFigure.getByRole("img")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
