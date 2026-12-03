import { expect, test } from "@playwright/test";
import { mesophyllSectionTitle } from "../../src/learning/leafMesophyllEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows the same leaf cross-section in the lesson, sheet and story without network", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [href, selector] of [
    ["lesson?id=ayt-temel-doku", ".guide-section"],
    ["cheatsheets?topic=detail-343", ".cheat-section"],
  ]) {
    await page.goto(`./#/${href}`);
    const figureSelector = `${selector} figure[data-section-figure="${mesophyllSectionTitle}"]`;
    const figure = page.locator(figureSelector);
    const clues = [/mezofili oluşturur/, /uzun palizat hücreleri/, /CO₂ fotosentez yapan hücrelerin/];
    for (const [step, clue] of clues.entries()) {
      if (step) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure).toContainText(clue);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: figureSelector })).issues).toEqual([]);
      if (selector === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`mezofil-${step}.png`));
    }
  }

  await page.goto("./#/academy?id=yaprak-desteginin-esnek-diregi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  await page.locator(".academy-stage summary").filter({ hasText: mesophyllSectionTitle }).press("Enter");
  const figure = page.locator(`.academy-stage figure[data-section-figure="${mesophyllSectionTitle}"]`);
  const forward = figure.getByRole("button", { name: "İleri", exact: true });
  await forward.press("Enter");
  await forward.press("Enter");
  await expect(figure).toContainText(/CO₂ fotosentez yapan hücrelerin/);
  expect(learning(await storage(page))).toEqual(before);
});
