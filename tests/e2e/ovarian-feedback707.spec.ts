import { expect, test } from "@playwright/test";
import { lutealSupportTitle, ovarianFeedbackStages, ovarianFeedbackTitle } from "../../src/learning/ovarianFeedback";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("reads feedback arrows and the two outcomes offline without learning credit", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [route, surface] of [
    ["lesson?id=ureme-menstrual-dongu", ".guide-section"],
    ["cheatsheets?topic=detail-324", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = page.locator(`${surface} figure[data-section-figure="${ovarianFeedbackTitle}"]`);
    const diagram = figure.getByRole("img");
    for (const [index, stage] of ovarianFeedbackStages.entries()) {
      await expect(diagram.getByText(stage.sign, { exact: true })).toHaveCount(stage.targets.length);
      await expect(figure.getByText(stage.outcome, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath(`feedback-${index}-320.png`));
      if (index < ovarianFeedbackStages.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(figure.getByText(ovarianFeedbackStages[2].outcome, { exact: true })).toBeVisible();
    const support = page.locator(surface).filter({ has: page.getByRole("heading", { name: lutealSupportTitle, exact: true }) });
    await expect(support.getByRole("rowheader", { name: "Yerleşme sonrası hCG desteği", exact: true })).toBeVisible();
    await expect(support.getByRole("cell", { name: /İşlevsel tabaka dökülür/ })).toBeVisible();
  }

  expect(learning(await storage(page))).toEqual(before);
});
