import { expect, test } from "@playwright/test";
import { fluxProjectionTitle } from "../../src/learning/fluxProjectionEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("rotates the square without changing the two perpendicular surfaces offline", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const initial = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=elektromanyetik-induksiyon", ".guide-section"],
    ["cheatsheets?topic=detail-382", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const selector = `${surface} figure[data-section-figure="${fluxProjectionTitle}"]`;
    const diagram = page.locator(selector);
    const control = diagram.getByRole("slider");
    await expect(diagram).toContainText("B ile normal arasındaki açı 60°");
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram.getByRole("img"), info.outputPath("aki-yandan-320.png"));
    await diagram.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(diagram).toContainText("K: 128 cm², L: 243 cm², M: 128 cm²");
    await control.press("Home");
    for (const [value, order] of [
      [0, "|Φₗ| > |Φₘ| > |Φₖ|"], [15, "|Φₗ| > |Φₘ| > |Φₖ|"],
      [30, "|Φₗ| > |Φₖ| = |Φₘ|"], [45, "|Φₗ| > |Φₖ| > |Φₘ|"],
      [60, "|Φₗ| > |Φₖ| > |Φₘ|"], [75, "|Φₖ| > |Φₗ| > |Φₘ|"], [90, "|Φₖ| > |Φₗ| > |Φₘ|"],
    ] as const) {
      await expect(control).toHaveValue(String(value));
      await expect(diagram).toContainText("L: 243 cm², M: 128 cm²");
      await expect(diagram).toContainText(order);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues, String(value)).toEqual([]);
      if (surface === ".guide-section" && [30, 90].includes(value)) {
        await captureStudyDiagram(page, diagram.getByRole("img"), info.outputPath(`aki-izdusum-${value}-320.png`));
      }
      if (value < 90) await control.press("ArrowRight");
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section figure[data-section-figure="${fluxProjectionTitle}"]`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(initial);
});
