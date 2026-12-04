import { expect, test } from "@playwright/test";
import { sameDayCycleTitle } from "../../src/learning/menstrualCycleReading";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows the same day through four bands in the offline lesson and cheat sheet", async ({ page, context }, info) => {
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
    const figure = page.locator(`${surface} figure[data-section-figure="LH tepesi ve ovulasyon"]`);
    const chart = figure.getByRole("img");
    const days = figure.getByRole("slider", { name: "Gün", exact: true });
    await expect(chart.getByText("Hipofiz hormonları", { exact: true })).toBeVisible();
    await expect(chart.getByText("Rahim iç tabakası", { exact: true })).toBeVisible();
    await expect(chart.getByText("Ovulasyon", { exact: true })).toBeVisible();
    await days.press("Home");
    await expect(figure.getByText("Gün 1. Yumurtalık: Folikül evresi. Rahim: Kanama.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, chart, info.outputPath("day-01-320.png"));
    await days.fill("14");
    if (surface === ".guide-section") await captureStudyDiagram(page, chart, info.outputPath("day-14-320.png"));
    await days.fill("21");
    await expect(figure.getByText("Gün 21. Yumurtalık: Luteal evre. Rahim: Salgı.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, chart, info.outputPath("day-21-320.png"));
    await days.press("End");
    await expect(figure.getByText(/Gün 28\. Yumurtalık: Luteal evre/)).toBeVisible();
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: sameDayCycleTitle, exact: true }) });
    await expect(section.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "3", exact: true }) }).getByRole("cell", { name: "Kanama", exact: true })).toBeVisible();
  }

  expect(learning(await storage(page))).toEqual(before);
});
