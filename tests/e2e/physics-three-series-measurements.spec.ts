import { expect, test } from "@playwright/test";
import { threeSeriesExampleTitle, threeSeriesTitle } from "../../src/learning/threeSeriesMeasurements";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("üç voltmetre ayrı gerilimleri, eşdeğer ise aynı akımı gösterir", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${threeSeriesTitle}"]`;
    const figure = page.locator(scope);
    const svg = figure.getByRole("img");
    const forward = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure).toContainText("Ortak akım 2 A. Eşdeğer direnç 12 Ω.");
    await expect(svg.getByText("V", { exact: true })).toHaveCount(0);
    await forward.press("Enter");
    await expect(svg.getByText("V", { exact: true })).toHaveCount(3);
    await expect(figure).toContainText("Gerilimler 4 V, 6 V, 14 V. Toplam 24 V.");
    const slider = figure.getByRole("slider", { name: "Üçüncü direnç", exact: true });
    await slider.press("Home");
    await expect(figure).toContainText("Ortak akım 4 A. Eşdeğer direnç 6 Ω.");
    await expect(figure).toContainText("Gerilimler 8 V, 12 V, 4 V. Toplam 24 V.");
    if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath("uc-voltmetre.png"));
    await forward.press("Enter");
    await expect(svg.getByText("6 Ω", { exact: true })).toBeVisible();
    await expect(svg.getByText("V", { exact: true })).toHaveCount(0);
    await expect(figure).toContainText("Ortak akım 4 A. Eşdeğer direnç 6 Ω.");
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: threeSeriesExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${threeSeriesExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution).toContainText("Gerilimler 4 V, 6 V, 14 V. Toplam 24 V.");
  }
  expect(learning(await storage(page))).toEqual(before);
});
