import { expect, test } from "@playwright/test";
import { ionicLewisTransferTitle } from "../../src/learning/mebiIonicLewisTransfer";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("moves one source electron by keyboard in both offline readers", async ({ page, context }, testInfo) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=iyonik-bag-ve-guclu-etkilesimler", ".guide-section"], ["./#/cheatsheets?topic=detail-153", ".cheat-section"]]) {
    await page.goto(route);
    const selector = `${section} figure[data-section-figure="${ionicLewisTransferTitle}"]`;
    const figure = page.locator(selector);
    const control = figure.getByRole("slider", { name: "Elektron aktarımı", exact: true });
    await expect(figure).toContainText("Na: 11 toplam elektron, 1 nokta. Cl: 17 toplam elektron, 7 nokta.");
    await control.press("ArrowRight");
    await expect(figure).toContainText("7 sabit nokta ve taşınan 1 nokta");
    await control.press("End");
    await expect(figure).toContainText("Na⁺: 10 toplam elektron, 0 nokta. Cl⁻: 18 toplam elektron, 8 nokta.");
    await expect(figure).toContainText("Toplam 28 elektron korunur");
    if (section === ".guide-section") await captureStudyDiagram(page, figure.locator("svg"), testInfo.outputPath("sodium-chloride.png"));
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
    }
    await control.press("Home");
    await expect(figure).toContainText("Cl: 17 toplam elektron, 7 nokta");
  }
  expect(learning(await storage(page))).toEqual(before);
});
