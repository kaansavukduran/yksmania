import { expect, test } from "@playwright/test";
import { vascularBundlePhotoTitle, vesselFormationTitle } from "../../src/learning/xylemFormationEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the vessel only after its side walls form in all three study surfaces", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [href, surface] of [
    ["lesson?id=ayt-iletim-doku", ".guide-section"],
    ["cheatsheets?topic=detail-344", ".cheat-section"],
    ["academy?id=iletim-istasyonunun-iki-borusu", ".academy-stage"],
  ]) {
    await page.goto(`./#/${href}`);
    if (surface === ".academy-stage") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-stage summary").filter({ hasText: vesselFormationTitle }).press("Enter");
    } else {
      const photo = page.getByRole("button", { name: `${vascularBundlePhotoTitle}: görseli büyüt`, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(950);
    }
    const selector = `${surface} figure[data-section-figure="${vesselFormationTitle}"]`;
    const figure = page.locator(selector);
    for (const [step, clue] of ["çekirdek ve canlı içerik", "ligninli ikincil çeper oluşur", "Yan çeperler kalır"].entries()) {
      if (step) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure).toContainText(clue);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
      if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`trake-${step}.png`));
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
