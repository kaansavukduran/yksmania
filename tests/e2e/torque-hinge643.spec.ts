import { expect, test } from "@playwright/test";
import { torqueHingeTitle } from "../../src/learning/torqueHingeEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes horizontal pull and hinge components in the offline lesson and study sheet", async ({ page, context }, info) => {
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
    const selector = `${surface} figure[data-section-figure="${torqueHingeTitle}"]`;
    const diagram = page.locator(selector);
    const height = diagram.getByRole("slider");
    await expect(diagram).toContainText("Sola çekiş F = 20 N");
    await expect(diagram).toContainText("sağa 20 N, yukarı 40 N");
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, diagram.getByRole("img"), info.outputPath("mentese-4d-320.png"));
    }
    await height.press("Home");
    for (const [value, force] of [[2, "40"], [3, "26,67"], [4, "20"], [5, "16"], [6, "13,33"]] as const) {
      await expect(height).toHaveValue(String(value));
      await expect(diagram).toContainText(`Sola çekiş F = ${force} N`);
      await expect(diagram).toContainText(`sağa ${force} N, yukarı 40 N`);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues, String(value)).toEqual([]);
      if (value < 6) await height.press("ArrowRight");
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section figure[data-section-figure="${torqueHingeTitle}"]`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(initial);
});
