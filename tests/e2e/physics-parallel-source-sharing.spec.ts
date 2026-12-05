import { expect, test } from "@playwright/test";
import { parallelSourceSharingExampleTitle, parallelSourceSharingTitle } from "../../src/learning/parallelSourceSharing";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("üç özdeş pilde kol akımlarını, ana akımı ve ortak gerilimi çevrimdışı karşılaştırır", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${parallelSourceSharingTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Pil başına iç direnç", exact: true });
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(graphic.getByText("6 V", { exact: true })).toBeVisible();
    await expect(figure.getByText("Ana ampermetre 2 A. Pil başına 2 A.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(graphic.getByText("8 V", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(graphic.getByText("9 V", { exact: true })).toBeVisible();
    await expect(graphic.getByText("1 A", { exact: true })).toHaveCount(3);
    await expect(figure.getByText("Ana ampermetre 3 A. Pil başına 1 A.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("paralel-uretec.png"));
    await slider.press("Home");
    await expect(graphic.getByText("10,8 V", { exact: true })).toBeVisible();
    await expect(graphic.getByText("1,2 A", { exact: true })).toHaveCount(3);
    await expect(figure.getByText("Ana ampermetre 3,6 A. Pil başına 1,2 A.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: parallelSourceSharingExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${parallelSourceSharingExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img").getByText("9 V", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
