import { expect, test } from "@playwright/test";
import { ductPressureExampleTitle, ductPressureTitle } from "../../src/learning/ductPressure";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("açık kanalın üç başlangıç yönü çevrimdışı ders ve Kopya Kağıdı’nda görünür", async ({ page, context }, info) => {
  test.setTimeout(100_000);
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
    const scope = `${surface} > figure[data-section-figure="${ductPressureTitle}"]`;
    const model = page.locator(scope);
    const control = model.getByRole("slider", { name: "Oda − kanal basıncı", exact: true });
    await expect(model.getByText("Oda 100.000 Pa, kanal 99.990 Pa.", { exact: true })).toBeVisible();
    await expect(model.getByText("Odadan kanala.", { exact: true })).toBeVisible();
    await control.press("ArrowLeft");
    await control.press("ArrowLeft");
    await expect(model.getByText("Basınç farkından akış yok.", { exact: true })).toBeVisible();
    await control.press("Home");
    await expect(model.getByText("Oda 100.000 Pa, kanal 100.020 Pa.", { exact: true })).toBeVisible();
    await expect(model.getByText("Kanaldan odaya.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("kanal-basinc-farki.png"));

    const example = page.locator(".worked-example").filter({ hasText: ductPressureExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${ductPressureTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
