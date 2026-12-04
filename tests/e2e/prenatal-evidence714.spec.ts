import { expect, test } from "@playwright/test";
import { prenatalDevelopmentTitle, prenatalEvidenceStages, prenatalEvidenceTitle } from "../../src/learning/prenatalEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("separates observation, screening and diagnostic information offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface] of [
    ["lesson?id=ureme-embriyonik-gelisim", ".guide-section"],
    ["cheatsheets?topic=detail-325", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = page.locator(`${surface} figure[data-section-figure="${prenatalEvidenceTitle}"]`);
    const diagram = figure.getByRole("img");
    for (const [index, stage] of prenatalEvidenceStages.entries()) {
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath(`prenatal-${index}-320.png`));
      if (index < prenatalEvidenceStages.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    const measurements = page.locator(surface).filter({ has: page.getByRole("heading", { name: prenatalEvidenceTitle, exact: true }) });
    await expect(measurements.getByRole("cell", { name: "İncelenen durum için olasılık", exact: true })).toBeVisible();
    const development = page.locator(surface).filter({ has: page.getByRole("heading", { name: prenatalDevelopmentTitle, exact: true }) });
    await expect(development.getByRole("rowheader", { name: "Folat ve folik asit", exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
