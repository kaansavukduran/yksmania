import { expect, test } from "@playwright/test";
import { triangleTrigSignsTitle } from "../../src/learning/rightTriangleTrigSigns";
import { captureStudyDiagram, expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the selected angle and checks coordinate signs and undefined ratios offline", async ({ page, context }, testInfo) => {
  test.setTimeout(85_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const lesson = "tyt-geo-dik-ucgen-031";
  await openCourse(page, { lesson, search: "Dik üçgen", title: "Dik üçgen: Pisagor, özel açılar ve Öklid bağıntıları" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [reader, route] of [
    [".guide-section", `lesson?id=${lesson}`],
    [".cheat-section", `cheatsheets?topic=topic-${lesson}`],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${triangleTrigSignsTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const slider = figure.getByRole("slider", { name: /Merkez açısı/ });
    const readout = figure.locator(".sf-readout");
    await expect(slider).toHaveValue("150");
    await expect(readout).toContainText("cos = −√3/2 ve y = sin = 1/2");
    if (reader === ".guide-section") {
      await captureStudyDiagram(page, figure.getByRole("img"), testInfo.outputPath("acinin-isareti-150.png"));
    }
    await slider.press("Home");
    await expect(readout).toContainText("cot tanımsız, çünkü y = 0");
    for (let step = 0; step < 6; step++) await slider.press("ArrowRight");
    await expect(slider).toHaveValue("90");
    await expect(readout).toContainText("tan tanımsız, çünkü x = 0");
    await expect(readout).toContainText("cot = x/y = 0");
    await slider.press("End");
    await expect(readout).toContainText("cos = −1 ve y = sin = 0");
    await expect(readout).toContainText("tan = y/x = 0");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(table.getByRole("row", { name: /Tanjant.*3\/4.*4\/3/ })).toBeVisible();
    await expect(table.getByRole("row", { name: /Kotanjant.*4\/3.*3\/4/ })).toBeVisible();
    await expectWholeWords(table);
    const example = page.locator(".worked-example").filter({ hasText: "150°’nin sinüs ve kosinüs işaretini bul" });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    await expect(example.locator(".worked-conclusion, .cheat-solution")).toContainText("90°’de tanjant tanımsızdır");
  }
  expect(learning(await storage(page))).toEqual(before);
});
