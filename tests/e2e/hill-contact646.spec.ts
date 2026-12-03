import { expect, test } from "@playwright/test";
import { hillContactTitle } from "../../src/learning/hillContactEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the hill normal force and crosses the contact limit offline at 320 pixels", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const initial = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=cembersel-hareket", ".guide-section"],
    ["cheatsheets?topic=detail-385", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const selector = `${surface} figure[data-section-figure="${hillContactTitle}"]`;
    const diagram = page.locator(selector);
    const control = diagram.getByRole("slider");
    await expect(diagram).toContainText("N/(mg) = 0,8");
    await control.press("Home");
    for (const [speed, reading] of [[0, "N/(mg) = 1"], [5, "N/(mg) = 0,95"], [10, "N/(mg) = 0,8"], [15, "N/(mg) = 0,55"], [20, "N/(mg) = 0,2"], [25, "Normal kuvvet sıfır"]] as const) {
      await expect(control).toHaveValue(String(speed));
      await expect(diagram).toContainText(reading);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues, String(speed)).toEqual([]);
      if (surface === ".guide-section" && [10, 25].includes(speed)) {
        await captureStudyDiagram(page, diagram.getByRole("img"), info.outputPath(`tumsek-${speed}-320.png`));
      }
      if (speed < 25) await control.press("ArrowRight");
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section figure[data-section-figure="${hillContactTitle}"]`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(initial);
});
