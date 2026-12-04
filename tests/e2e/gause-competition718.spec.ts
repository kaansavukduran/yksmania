import { expect, test } from "@playwright/test";
import { gauseCompetitionTitle } from "../../src/learning/gauseCompetitionEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares Gause's recorded counts and keeps the missing day visible offline", async ({ page, context }, info) => {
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
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: gauseCompetitionTitle, exact: true }) });
    const figure = section.locator(`figure[data-section-figure="${gauseCompetitionTitle}"]`);
    const slider = figure.getByRole("slider", { name: "Gün", exact: true });
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure).toContainText("P. aurelia: 510 · P. caudatum: 180");
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("ayri-320.png"));
    await slider.press("Home");
    await slider.press("ArrowRight");
    await expect(figure).toContainText("Gün 1 · Özgün tabloda bu gün için ölçüm verilmemiştir.");
    await next.press("Enter");
    for (let move = 0; move < 7; move++) await slider.press("ArrowRight");
    await expect(figure).toContainText("Gün 8 · P. aurelia: 221 · P. caudatum: 124");
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("karisik-320.png"));
    await next.press("Enter");
    await slider.press("End");
    await expect(figure).toContainText("Gün 25 · Tek tür: 180 · Karışık: 20");
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("karsilastirma-320.png"));
    const selected = section.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "25", exact: true }) });
    await expect(selected.getByRole("cell").last()).toHaveAccessibleName("20");
  }
  expect(learning(await storage(page))).toEqual(before);
});
