import { expect, test } from "@playwright/test";
import { aquaticLightSteps, aquaticLightTitle } from "../../src/learning/aquaticLightEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares depth and clarity under the same light scale offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface] of [
    ["lesson?id=ekoloji-komunite", ".guide-section"],
    ["cheatsheets?topic=detail-326", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: aquaticLightTitle, exact: true }) });
    const figure = section.locator(`figure[data-section-figure="${aquaticLightTitle}"]`);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const back = figure.getByRole("button", { name: "Geri", exact: true });
    await expect(figure.getByText(aquaticLightSteps[0].explanation, { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("derinlik-320.png"));
    await next.press("Enter");
    await expect(figure.getByText(aquaticLightSteps[1].explanation, { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("bulaniklik-320.png"));
    await expect(back).toBeFocused();
    await back.press("Enter");
    await expect(figure.getByText(aquaticLightSteps[0].explanation, { exact: true })).toBeVisible();
    const row = section.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Bulanık su · 10 m", exact: true }) });
    await expect(row.getByRole("cell", { name: "%6,25", exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
