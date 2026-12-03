import { expect, test } from "@playwright/test";
import { dormancyComparisonTitle, dormancyRounds, germinationFactorsTitle } from "../../src/learning/germinationConditions";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("uses the same water conditions to distinguish dormancy offline", async ({ page, context }, info) => {
  test.setTimeout(95_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=bitkilerde-dollenme-cimlenme", ".guide-section"],
    ["cheatsheets?topic=detail-356", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = page.locator(`${surface} figure[data-section-figure="${dormancyComparisonTitle}"]`);
    const svg = figure.getByRole("img");
    for (const [stage, entry] of dormancyRounds.entries()) {
      await expect(figure.getByText(entry.detail, { exact: true })).toBeVisible();
      await expect(svg.getByText("Kök çıktı", { exact: true })).toHaveCount(stage);
      await expect(svg.getByText("Kök çıkmadı", { exact: true })).toHaveCount(2 - stage);
      if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath(`dormansi-${stage}-320.png`));
      if (stage < dormancyRounds.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(svg.getByText("Kök çıktı", { exact: true })).toHaveCount(1);
    const factors = page.locator(surface).filter({ has: page.getByRole("heading", { name: germinationFactorsTitle, exact: true }) });
    await expect(factors.getByRole("table").getByRole("rowheader")).toHaveText(["Sıcaklık", "Su", "Oksijen"]);
  }
  expect(learning(await storage(page))).toEqual(before);
});
