import { expect, test } from "@playwright/test";
import { electricalEnergyTimeExampleTitle, electricalEnergyTimeTitle } from "../../src/learning/electricalEnergyTime";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("devrede geçen süre toplam enerjiyi artırır, grafiğin güç eğimi sabit kalır", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${electricalEnergyTimeTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Geçen süre", exact: true });
    await expect(figure.getByText("1 s’de 2 C geçer. Enerji 24 J olur.", { exact: true })).toBeVisible();
    await expect(graphic.getByText("24 W", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByText("6 s’de 12 C geçer. Enerji 144 J olur.", { exact: true })).toBeVisible();
    await expect(graphic.getByText("24 W", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(graphic.getByText("Elektron", { exact: true })).toBeVisible();
    await expect(figure.getByText("6 s’de 24 C geçer. Enerji 288 J olur.", { exact: true })).toBeVisible();
    await expect(graphic.getByText("48 W", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("enerji-guc-sure.png"));
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: electricalEnergyTimeExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${electricalEnergyTimeExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText("4 s’de 8 C geçer. Enerji 96 J olur.", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
