import { expect, test } from "@playwright/test";
import { peridermTitle, woodGrowthTitle } from "../../src/learning/woodGrowthEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares two kinds of cambium and their directions offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=ayt-meristem-doku", ".guide-section"],
    ["cheatsheets?topic=detail-342", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    for (const [title, key, phrases] of [
      [woodGrowthTitle, "odun", ["Birincil ksilem", "En yeni hücreler kambiyuma yakın oluşur", "Dışta periderm"]],
      [peridermTitle, "periderm", ["dışa koruyucu mantar", "içe felloderm"]],
    ] as const) {
      const selector = `${surface} figure[data-section-figure="${title}"]`;
      const figure = page.locator(selector);
      for (const [step, phrase] of phrases.entries()) {
        if (step) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(figure).toContainText(phrase);
        expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
        if (surface === ".guide-section" && step === phrases.length - 1) {
          await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`${key}-320.png`));
        }
      }
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section figure[data-section-figure="${woodGrowthTitle}"]`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
