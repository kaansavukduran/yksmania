import { expect, test } from "@playwright/test";
import { electricalProtectionExampleTitle, electricalProtectionTitle } from "../../src/learning/electricalProtection";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("elektrik tehlikelerini ve iki koruma türünü ders ve kopya kağıdında çevrimdışı ayırır", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${electricalProtectionTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(graphic.getByText("Akım yolu", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(graphic.getByText("4 birim ısı gücü", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(graphic.getByText("Koruma yolu", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(graphic.getByText("Sigorta", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Kaçak akım koruması", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("koruma-ayrimi.png"));
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: electricalProtectionExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${electricalProtectionExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText("2 kat akımda ısı gücü 4 kat olur.", { exact: true })).toBeVisible();
    await solution.getByRole("slider", { name: "Yeni akımın ilk akıma oranı", exact: true }).press("ArrowLeft");
    await expect(solution.getByText("1,5 kat akımda ısı gücü 2,25 kat olur.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("isi-orani.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
