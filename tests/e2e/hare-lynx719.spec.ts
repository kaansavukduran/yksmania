import { expect, test } from "@playwright/test";
import { hareLynxTitle } from "../../src/learning/hareLynxEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares the measured timing of two trading record peaks offline", async ({ page, context }, info) => {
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
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: hareLynxTitle, exact: true }) });
    const figure = section.locator(`figure[data-section-figure="${hareLynxTitle}"]`);
    const year = figure.getByRole("slider", { name: "Yıl", exact: true });
    await expect(figure).toContainText("1863 · Tavşan: 152.650 · Vaşak: 14.330 kürk kaydı.");
    for (let move = 0; move < 4; move++) await year.press("ArrowRight");
    await expect(figure).toContainText("1867 · Tavşan: 14.750 · Vaşak: 72.770 kürk kaydı.");
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("tavsan-vasak-320.png"));
    const peakTable = section.getByRole("table");
    const first = peakTable.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "1858–1870", exact: true }) });
    const second = peakTable.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "1881–1890", exact: true }) });
    await expect(first.getByRole("cell").last()).toHaveAccessibleName("4 yıl");
    await expect(second.getByRole("cell").last()).toHaveAccessibleName("Aynı yıl");
  }
  expect(learning(await storage(page))).toEqual(before);
});
