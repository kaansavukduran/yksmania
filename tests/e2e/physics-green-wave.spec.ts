import { expect, test } from "@playwright/test";
import { greenWaveSolutionTitle, greenWaveTitle } from "../../src/learning/mebiGreenWave";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares arrival with both green windows in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=dogrusal-hareket"],
    [".cheat-section", "cheatsheets?topic=detail-116"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${greenWaveTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("img").getByText("70", { exact: true })).toBeVisible();
    await expect(figure.getByRole("img").getByText("Yeşil", { exact: true })).toHaveClass(/\bsf-c\b/);
    await expect(figure.getByRole("listitem").filter({ hasText: "varış 18 s. Yeşil aralığında" })).toBeVisible();
    const slider = figure.getByRole("slider", { name: /Aracın sürati/ });
    await slider.press("ArrowLeft");
    await slider.press("ArrowLeft");
    await expect(figure.getByRole("listitem").filter({ hasText: "varış 21 s. Yeşil aralığında" })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("img").getByText("Varış 42 s", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "varış 42 s. Yeşil aralığının dışında" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Aynı sürat iki ışıkta da yeşile denk gelir mi?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${greenWaveSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "varış 42 s. Yeşil aralığının dışında" })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("yesil-dalga.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
