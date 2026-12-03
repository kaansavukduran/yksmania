import { expect, test } from "@playwright/test";
import { torqueInclineTitle } from "../../src/learning/torqueInclineEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("holds the vertical component constant when the pulling angle changes offline", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const initial = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=tork-denge", ".guide-section"],
    ["cheatsheets?topic=detail-371", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const selector = `${surface} figure[data-section-figure="${torqueInclineTitle}"]`;
    const diagram = page.locator(selector);
    const control = diagram.getByRole("slider");
    await expect(diagram).toContainText("F = 32 N");
    await control.press("Home");
    for (const [angle, forceRight] of [[15, "59,7"], [30, "27,7"], [45, "16"], [60, "9,2"], [75, "4,3"]] as const) {
      await expect(control).toHaveValue(String(angle));
      await expect(diagram).toContainText("Fᵧ = 16 N");
      await expect(diagram).toContainText(`Destek ${forceRight} N sola ve 24 N yukarı`);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues, String(angle)).toEqual([]);
      if (surface === ".guide-section" && [15, 75].includes(angle)) {
        await captureStudyDiagram(page, diagram.getByRole("img"), info.outputPath(`egik-kuvvet-${angle}-320.png`));
      }
      if (angle < 75) await control.press("ArrowRight");
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section figure[data-section-figure="${torqueInclineTitle}"]`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(initial);
});
