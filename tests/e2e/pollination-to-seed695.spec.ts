import { expect, test } from "@playwright/test";
import { pollinationToSeedStages, pollinationToSeedTitle } from "../../src/learning/pollinationToSeed";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows the pollen tube, two fertilization products, and the seed diagram offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=bitki-tozlasma", ".guide-section"],
    ["lesson?id=bitkilerde-dollenme-cimlenme", ".guide-section"],
    ["cheatsheets?topic=detail-355", ".cheat-section"],
    ["cheatsheets?topic=detail-356", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${pollinationToSeedTitle}"]`;
    const figure = page.locator(scope);
    const svg = figure.getByRole("img");
    for (const [index, step] of pollinationToSeedStages.entries()) {
      await expect(figure.getByText(step.detail, { exact: true })).toBeVisible();
      if (index === 3) {
        await expect(svg.getByText("2n", { exact: true })).toBeVisible();
        await expect(svg.getByText("3n", { exact: true })).toBeVisible();
        for (const width of [320, 375]) {
          await page.setViewportSize({ width, height: 850 });
          expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
        }
        await page.setViewportSize({ width: 320, height: 850 });
      }
      if (route === "lesson?id=bitkilerde-dollenme-cimlenme") {
        await captureStudyDiagram(page, svg, info.outputPath(`tohum-${index}-320.png`));
      }
      if (index < pollinationToSeedStages.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await expect(svg.getByText("Tohum kabuğu", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(svg.getByText("3n", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
