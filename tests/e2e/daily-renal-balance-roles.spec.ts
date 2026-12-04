import { expect, test } from "@playwright/test";
import { dailyRenalBalanceTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes daily kidney blood flow, filtrate, and urine offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=nefron-isleyisi"],
    [".cheat-section", "cheatsheets?topic=detail-320"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${dailyRenalBalanceTitle}"]`;
    const model = page.locator(scope);
    const chart = model.getByRole("img");
    const volume = model.getByRole("slider", { name: /Günlük idrar örneği/ });
    await expect(chart.getByText("1.600 L/gün", { exact: true })).toBeVisible();
    await expect(chart.getByText("180 L/gün", { exact: true })).toBeVisible();
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(chart.getByText("180 − 1,5 = 178,5 L/gün", { exact: true })).toBeVisible();
    await volume.press("ArrowRight");
    await expect(chart.getByText("180 − 1,6 = 178,4 L/gün", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, chart, info.outputPath("gunluk-bobrek-bilancosu-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
