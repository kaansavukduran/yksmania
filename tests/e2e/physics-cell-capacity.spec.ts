import { expect, test } from "@playwright/test";
import { cellCapacityExampleTitle, cellCapacityTitle } from "../../src/learning/cellCapacity";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("kaynak tablosundaki üç pil süresini ve dördüncü örneği çevrimdışı çözer", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [surface, route] of [
    [".guide-section", "lesson?id=elektrik-akimi"],
    [".cheat-section", "cheatsheets?topic=detail-123"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: cellCapacityTitle, exact: true }) });
    await expect(section.getByRole("row")).toHaveCount(4);
    const scope = `${surface} figure[data-section-figure="${cellCapacityTitle}"]`;
    const figure = page.locator(scope);
    const slider = figure.getByRole("slider", { name: "Geçen süre payı" });
    const rows = [
      ["4.000 mAh ÷ 20 mA = 200 saat.", "100 saat", "2.000 mAh"],
      ["6.000 mAh ÷ 100 mA = 60 saat.", "30 saat", "3.000 mAh"],
      ["8.000 mAh ÷ 4.000 mA = 2 saat.", "1 saat", "4.000 mAh"],
      ["8.000 mAh ÷ 800 mA = 10 saat.", "5 saat", "4.000 mAh"],
    ];
    for (const [index, [ratio, halfway, remaining]] of rows.entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByText(ratio, { exact: true })).toBeVisible();
      await slider.press("Home");
      await slider.press("ArrowRight");
      await slider.press("ArrowRight");
      await expect(figure.getByText(`Geçen süre ${halfway}. Kalan kapasite ${remaining}.`, { exact: true })).toBeVisible();
    }
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("pil-kapasitesi.png"));
    await slider.press("End");
    await expect(figure.getByText("Geçen süre 10 saat. Kalan kapasite 0 mAh.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: cellCapacityExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${cellCapacityExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText("8.000 mAh ÷ 800 mA = 10 saat.", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
