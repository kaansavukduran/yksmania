import { expect, test } from "@playwright/test";
import { sourceEnergyExampleTitle, sourceEnergyTitle } from "../../src/learning/sourceEnergyPerCharge";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("üretecin uç gerilimini ve devreye aktarılan enerjiyi bağımsız okur", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${sourceEnergyTitle}"]`;
    const figure = page.locator(scope);
    const slider = figure.getByRole("slider", { name: "Kapalı yolda geçen yük" });
    await expect(figure.getByText(/Pil uçları 1,5 V\. Kesitten geçen yük 0 C\. Aktarılan enerji 0 J\./)).toBeVisible();
    await expect(figure.getByRole("img").getByText("Lamba sönük")).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await slider.press("ArrowRight");
    await slider.press("ArrowRight");
    await expect(figure.getByText(/Pil uçları 1,5 V\. Kesitten geçen yük 3 C\. Aktarılan enerji 4,5 J\./)).toBeVisible();
    const graphic = figure.getByRole("img");
    const lampLabel = graphic.getByText("Lamba yanar");
    await expect(lampLabel).toBeVisible();
    const labelBox = await lampLabel.boundingBox();
    const bulbBox = await graphic.locator("circle").boundingBox();
    expect(labelBox!.x + labelBox!.width).toBeLessThan(bulbBox!.x);
    await expect(figure.getByText(/akım artıdan eksiye, elektronlar eksiden artıya/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("uretec-enerji.png"));
    await slider.press("End");
    await expect(figure.getByText(/Kesitten geçen yük 6 C\. Aktarılan enerji 9 J\./)).toBeVisible();
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(figure.getByText(/Pil uçları 1,5 V\. Kesitten geçen yük 0 C\. Aktarılan enerji 0 J\./)).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: sourceEnergyExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${sourceEnergyExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText(/Kesitten geçen yük 3 C\. Aktarılan enerji 4,5 J\./)).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
