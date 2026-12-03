import { expect, test } from "@playwright/test";
import { sieveDevelopmentTitle } from "../../src/learning/phloemEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes a phloem end plate from the lateral companion cell connections", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [href, surface] of [
    ["lesson?id=ayt-iletim-doku", ".guide-section"],
    ["cheatsheets?topic=detail-344", ".cheat-section"],
  ]) {
    await page.goto(`./#/${href}`);
    const selector = `${surface} figure[data-section-figure="${sieveDevelopmentTitle}"]`;
    const figure = page.locator(selector);
    for (const [step, clue] of ["öncülünde çekirdek vardır", "canlı kalır ve çekirdeğini yitirir", "plazmodezmalarla kalburlu elemana bağlıdır"].entries()) {
      if (step) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure).toContainText(clue);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
      if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`floem-${step}.png`));
    }
    const comparison = page.locator(surface).filter({ has: page.getByRole("heading", { name: "İletim sistemini oluşturan hücreleri karşılaştır", exact: true }) });
    const table = comparison.getByRole("table");
    await expect(table.getByRole("columnheader", { name: "Floem", exact: true })).toBeVisible();
    await expect(table.getByRole("cell", { name: "Kalburlu plakanın gözenekleri", exact: true })).toBeVisible();
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
