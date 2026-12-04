import { expect, test } from "@playwright/test";
import { carryingTimeTitle } from "../../src/learning/carryingCapacityTimeEvidence";
import { agePyramidTitle } from "../../src/learning/populationAgeEvidence";
import { exponentialComparisonTitle, survivalCohortTitle } from "../../src/learning/survivalCohortEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("reads survival, growth and equal-scale age pyramids from both offline readers", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface] of [
    ["lesson?id=ekoloji-populasyon", ".guide-section"],
    ["cheatsheets?topic=detail-327", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const diagram = (title: string) => page.locator(`${surface} figure[data-section-figure="${title}"]`);
    const survival = diagram(survivalCohortTitle);
    await survival.getByRole("slider", { name: "Göreli yaş adımı", exact: true }).press("Home");
    await expect(survival.getByText(/Tip I: 1.000 · Tip II: 1.000 · Tip III: 1.000/)).toBeVisible();
    await survival.getByRole("slider", { name: "Göreli yaş adımı", exact: true }).press("ArrowRight");
    await expect(survival.getByText(/Tip I: 998 · Tip II: 600 · Tip III: 145/)).toBeVisible();
    await expect(diagram(exponentialComparisonTitle).getByRole("img")).toBeVisible();
    const growth = diagram(carryingTimeTitle);
    await expect(growth.getByText(/0. hafta: yaklaşık 8 birey/)).toBeVisible();
    await growth.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(growth.getByText(/0. hafta: yaklaşık 160 birey/)).toBeVisible();
    await growth.getByRole("slider", { name: "Hafta", exact: true }).press("End");
    await expect(growth.getByText(/20. hafta: yaklaşık 120 birey/)).toBeVisible();
    const pyramid = diagram(agePyramidTitle);
    await expect(pyramid.getByText("0–14 yaş: 300 kişi, %30.", { exact: true })).toBeVisible();
    await pyramid.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(pyramid.getByText("0–14 yaş: 175 kişi, %17,5.", { exact: true })).toBeVisible();
    await pyramid.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(pyramid.getByText("0–14 yaş: 110 kişi, %11.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") {
      for (const [key, figure] of [["survival", survival], ["growth", growth], ["pyramid", pyramid]] as const) {
        await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`${key}-320.png`));
      }
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
