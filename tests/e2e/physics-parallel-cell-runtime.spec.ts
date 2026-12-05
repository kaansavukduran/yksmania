import { expect, test } from "@playwright/test";
import { parallelCellRuntimeExampleTitle, parallelCellRuntimeTitle } from "../../src/learning/parallelCellRuntime";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("bir pil devreden çıkınca diğer paralel kolların akımını ve süreyi yeniden okur", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${parallelCellRuntimeTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Her pilin kapasitesi", exact: true });
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(graphic.getByText("1 A", { exact: true })).toHaveCount(3);
    await expect(figure.getByText("1,5 Ah’lik pil için ideal süre 1,5 saat.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(graphic.getByText("0,75 A", { exact: true })).toHaveCount(4);
    await expect(figure.getByText("1,5 Ah’lik pil için ideal süre 2 saat.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(graphic.getByText("0 A", { exact: true })).toBeVisible();
    await expect(graphic.getByText("12 V", { exact: true })).toBeVisible();
    await expect(graphic.getByText("1 A", { exact: true })).toHaveCount(3);
    await expect(figure.getByText("Ana akım 3 A. Etkin pil başına 1 A. 3 etkin kol.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("bir-paralel-kol-acik.png"));
    await slider.press("End");
    await expect(figure.getByText("3 Ah’lik pil için ideal süre 3 saat.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: parallelCellRuntimeExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${parallelCellRuntimeExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img").getByText("0 A", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
