import { expect, test } from "@playwright/test";
import { cordBloodTitle, fetalStages, fetalTimingTitle } from "../../src/learning/fetalTiming";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares fetal development on two week counts while offline", async ({ page, context }, info) => {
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
    const figure = page.locator(`${surface} figure[data-section-figure="${fetalTimingTitle}"]`);
    const diagram = figure.getByRole("img");
    for (const [index, stage] of fetalStages.entries()) {
      await expect(diagram.getByText(`${stage.gestation}. hafta`, { exact: true })).toBeVisible();
      await expect(diagram.getByText(`Yaklaşık ${stage.gestation - 2}. hafta`, { exact: true })).toBeVisible();
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath(`fetus-${index}-320.png`));
      if (index < fetalStages.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    const guide = page.locator(surface).filter({ has: page.getByRole("heading", { name: fetalTimingTitle, exact: true }) });
    await expect(guide.getByRole("columnheader", { name: "Klinik gebelik haftası", exact: true })).toBeVisible();
    await expect(page.locator(surface).getByRole("heading", { name: cordBloodTitle, exact: true })).toBeVisible();
  }

  expect(learning(await storage(page))).toEqual(before);
});
