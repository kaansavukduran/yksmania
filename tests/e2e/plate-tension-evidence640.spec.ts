import { expect, test } from "@playwright/test";
import { plateTensionTitle } from "../../src/learning/plateTensionEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows the source's three-force and two-force cases in a saved offline profile", async ({ page, context }, info) => {
  test.setTimeout(65000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const initial = learning(await storage(page));
  const selector = `figure[data-section-figure="${plateTensionTitle}"]`;
  for (const [route, surface] of [
    ["lesson?id=duzgun-alan-paralel-levhalar", ".guide-section"],
    ["cheatsheets?topic=detail-378", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const figure = page.locator(`${surface} ${selector}`);
    const weight = figure.getByRole("slider");
    await expect(figure).toContainText("düşeyle açı 45°");
    await weight.press("Home");
    await expect(figure).toContainText("düşeyle açı 90°");
    await expect(figure).toContainText("yatay gerilme elektrik kuvvetini dengeler");
    expect((await page.evaluate(svgLayoutAudit, { scope: `${surface} ${selector}` })).issues).toEqual([]);
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("ip-yatay-320.png"));
    }
    for (let i = 1; i <= 8; i++) {
      await weight.press("ArrowRight");
      await expect(weight).toHaveValue(String(i / 4));
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: `${surface} ${selector}` })).issues, String(i / 4)).toEqual([]);
    }
    await expect(figure).toContainText("düşeyle açı 26,6°");
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("ip-acili-320.png"));
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section ${selector}`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(initial);
});
