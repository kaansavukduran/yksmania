import { expect, test } from "@playwright/test";
import { geneticEvidenceCases, geneticEvidenceTitle } from "../../src/learning/geneticEvidenceTimeline";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("reads historical evidence in order from both app routes without granting learning credit", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface] of [
    ["lesson?id=kalitim-molekulu-kesfi", ".guide-section"],
    ["cheatsheets?topic=detail-329", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = page.locator(`${surface} figure[data-section-figure="${geneticEvidenceTitle}"]`);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [index, item] of geneticEvidenceCases.entries()) {
      if (index) await next.press("Enter");
      await expect(figure.getByText(item.question, { exact: true })).toBeVisible();
      await expect(figure.getByText(item.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section" && [0, 4].includes(index)) {
        await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`evidence-${item.year}.png`));
      }
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
