import { expect, test } from "@playwright/test";
import { lampBrightnessExampleTitle, lampBrightnessTitle } from "../../src/learning/lampBrightnessConnections";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("özdeş lambalarda ortak düğümleri ve gücü çevrimdışı karşılaştırır", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${lampBrightnessTitle}"]`;
    const figure = page.locator(scope);
    const readout = (value: string) => figure.getByText(value, { exact: true });
    await expect(figure.getByRole("img").getByText("M · 2 A", { exact: true })).toBeVisible();
    await expect(readout("K. 6 V × 1 A = 6 W.")).toBeVisible();
    await expect(readout("M. 12 V × 2 A = 24 W.")).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("paralel-ve-seri.png"));
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(readout("L. 18 V × 3 A = 54 W.")).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(readout("K. 18 V × 3 A = 54 W.")).toBeVisible();
    await expect(readout("L. 9 V × 1,5 A = 13,5 W.")).toBeVisible();
    await figure.getByRole("slider", { name: "Kaynak gerilimi", exact: true }).press("End");
    await expect(readout("M. 12 V × 2 A = 24 W.")).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: lampBrightnessExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${lampBrightnessExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText("M. 18 V × 3 A = 54 W.", { exact: true })).toBeVisible();
    await solution.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(solution.getByText("M. 9 V × 1,5 A = 13,5 W.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("sekil-ii.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
