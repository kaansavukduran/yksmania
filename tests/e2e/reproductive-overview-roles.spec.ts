import { expect, test } from "@playwright/test";
import { fertilizationStepsTitle } from "../../src/learning/fertilizationSteps";
import { reproductiveOverviewTitle } from "../../src/learning/testisObservation";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the fertilization role alongside the male reproductive route in both offline readers", async ({ page, context }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=erkek-ureme-organlari"],
    [".cheat-section", "cheatsheets?topic=detail-321"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: reproductiveOverviewTitle, exact: true }) });
    await expect(section.getByText(/Eşeysiz üremede gametler birleşmez/)).toBeVisible();
    const scope = `${surface} figure[data-section-figure="${fertilizationStepsTitle}"]`;
    const figure = page.locator(scope);
    await expect(section.locator(`figure[data-section-figure="${fertilizationStepsTitle}"]`)).toBeVisible();
    const diagram = figure.getByRole("img");
    await expect(diagram.getByText("n + n → 2n", { exact: true })).toHaveCount(0);
    for (let stage = 0; stage < 3; stage++) {
      await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await expect(diagram.getByText("n + n → 2n", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    await expect(page.locator(`${surface} figure[data-section-figure="Taşıma yolunu birleşme noktasından izle"]`)).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
