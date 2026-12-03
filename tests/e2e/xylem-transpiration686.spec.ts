import { expect, test } from "@playwright/test";
import { transpirationPathSteps, transpirationPathTitle } from "../../src/learning/xylemTranspirationEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows the tree water path and reads three magnified sections offline", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=bitki-madde-tasinmasi", ".guide-section"],
    ["cheatsheets?topic=detail-349", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const figure = page.locator(`${surface} figure[data-section-figure="${transpirationPathTitle}"]`);
    const svg = figure.getByRole("img");
    await expect(svg).toHaveAccessibleName(/yanında yukarı bakan su oku/);
    await expect(svg.getByText("Mezofil ve su filmi", { exact: true })).toBeVisible();
    for (const [index, step] of transpirationPathSteps.entries()) {
      await expect(figure.getByText(step.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath(`agac-${index}-320.png`));
      if (index < transpirationPathSteps.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await expect(svg.getByText("Emici tüy", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(svg.getByText("Kohezyon", { exact: true })).toBeVisible();
    await expect(svg.getByText("Adhezyon", { exact: true })).toBeVisible();
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
