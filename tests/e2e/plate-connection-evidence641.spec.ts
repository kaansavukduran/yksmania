import { expect, test } from "@playwright/test";
import { plateConnectionTitle } from "../../src/learning/plateConnectionEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("uses the same gap in both connection cases in the lesson and quick sheet offline", async ({ page, context }, info) => {
  test.setTimeout(65000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const initial = learning(await storage(page));
  const selector = `figure[data-section-figure="${plateConnectionTitle}"]`;
  for (const [route, surface] of [
    ["lesson?id=duzgun-alan-paralel-levhalar", ".guide-section"],
    ["cheatsheets?topic=detail-378", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const model = page.locator(`${surface} ${selector}`);
    const gap = model.getByRole("slider");
    await expect(gap).toHaveValue("2");
    await expect(model).toContainText("Alan E/E₀ = 0,5, gerilim V/V₀ = 1, yük Q/Q₀ = 0,5.");
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(gap).toHaveValue("2");
    await expect(model).toContainText("Alan E/E₀ = 1, gerilim V/V₀ = 2, yük Q/Q₀ = 1.");
    await gap.press("Home");
    for (let index = 0; index <= 4; index++) {
      await expect(gap).toHaveValue(String(1 + index / 2));
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: `${surface} ${selector}` })).issues).toEqual([]);
      if (index < 4) await gap.press("ArrowRight");
    }
    await expect(model).toContainText("gerilim V/V₀ = 3");
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("baglanti-kesik-320.png"));
    }
    await model.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(gap).toHaveValue("3");
    await expect(model).toContainText("gerilim V/V₀ = 1");
    expect((await page.evaluate(svgLayoutAudit, { scope: `${surface} ${selector}` })).issues).toEqual([]);
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("uretec-bagli-320.png"));
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section ${selector}`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(initial);
});
