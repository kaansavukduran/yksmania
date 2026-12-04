import { expect, test } from "@playwright/test";
import { renalBufferTitle, renalWaterFeedbackTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("traces renal water feedback and the named bicarbonate buffer offline", async ({ page, context }, info) => {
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
    const feedbackScope = `${surface} figure[data-section-figure="${renalWaterFeedbackTitle}"]`;
    const feedback = page.locator(feedbackScope);
    await expect(feedback.getByRole("img").getByText("Olağan ADH salınımı", { exact: true })).toBeVisible();
    await feedback.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(feedback.getByRole("img").getByText("Plazma seyrelmeye yönelir", { exact: true })).toBeVisible();
    await expect(feedback.getByText(/negatif geri bildirimdir/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: feedbackScope, figuresOnly: true })).toMatchObject({ issues: [] });

    const bufferScope = `${surface} figure[data-section-figure="${renalBufferTitle}"]`;
    const buffer = page.locator(bufferScope);
    await expect(buffer.getByRole("img").getByText("Karbonik asit", { exact: true })).toBeVisible();
    await expect(buffer.getByText(/H₂CO₃ karbonik asit, HCO₃⁻ bikarbonattır/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: bufferScope, figuresOnly: true })).toMatchObject({ issues: [] });
    await buffer.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(buffer.getByRole("img").getByText("CO₂ solukla uzaklaşır", { exact: true })).toBeVisible();
    await expect(buffer.getByRole("img").getByText("H⁺ atılır, HCO₃⁻ korunur", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: bufferScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, buffer.getByRole("img"), info.outputPath("bobrek-ph-dengesi-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
