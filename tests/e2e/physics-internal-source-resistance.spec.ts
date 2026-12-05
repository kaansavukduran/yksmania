import { expect, test } from "@playwright/test";
import { internalSourceExampleTitle, internalSourceTitle } from "../../src/learning/internalSourceResistance";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("açık devrede EMK, kapalı devrede iç direnç düşümünden kalan gerilimi okur", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${internalSourceTitle}"]`;
    const figure = page.locator(scope);
    const meter = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "İç direnç", exact: true });
    await expect(meter.getByText("8 V", { exact: true })).toBeVisible();
    await expect(figure.getByText("İç düşüm 1 V. Üreteç uçları 8 V.", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(meter.getByText("9 V", { exact: true })).toBeVisible();
    await expect(figure.getByText("Ana devrede 0 A. İdeal voltmetre akım çekmez.", { exact: true })).toBeVisible();
    await slider.press("Home");
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(meter.getByText("9 V", { exact: true })).toBeVisible();
    await expect(figure.getByText("Ana devrede 1,125 A. İdeal voltmetre akım çekmez.", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(meter.getByText("6 V", { exact: true })).toBeVisible();
    await expect(figure.getByText("İç düşüm 3 V. Üreteç uçları 6 V.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, meter, info.outputPath("uretec-ic-direnc.png"));
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: internalSourceExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${internalSourceTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img").getByText("8 V", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
