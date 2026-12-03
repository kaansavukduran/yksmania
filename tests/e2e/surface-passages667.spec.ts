import { expect, test } from "@playwright/test";
import { hydathodeSection, lenticelSection, passageComparisonSection, rosePrickleSection } from "../../src/learning/surfacePassagesEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the photos, the three passage diagrams and the original comparison offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [href, surface] of [
    ["lesson?id=bitki-ortu-doku", ".guide-section"],
    ["cheatsheets?topic=detail-345", ".cheat-section"],
  ]) {
    await page.goto(`./#/${href}`);
    for (const [title, width] of [[hydathodeSection, 880], [rosePrickleSection, 811], [lenticelSection, 765]] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const opener = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => opener.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await opener.press("Enter");
      await expect(page.getByRole("dialog", { name: title, exact: true }).getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(opener).toBeFocused();
    }
    const comparison = page.locator(surface).filter({ has: page.getByRole("heading", { name: passageComparisonSection, exact: true }) });
    await expect(comparison.getByRole("columnheader", { name: "Lentisel", exact: true })).toBeVisible();
    const selector = `${surface} figure[data-section-figure="${passageComparisonSection}"]`;
    const figure = page.locator(selector);
    for (const [step, clue] of ["buhar hâlinde", "Damla sıvıdır", "gaz geçişine katkı"].entries()) {
      if (step) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure).toContainText(clue);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
      if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`gozenek-${step}-320.png`));
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
