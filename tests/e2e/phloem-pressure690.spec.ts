import { expect, test } from "@playwright/test";
import { phloemPressureStages, pressureFlowTitle } from "../../src/learning/phloemPressureStages";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows phloem pressure flow stages in the transport lessons and sheets offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=ayt-iletim-doku", ".guide-section"],
    ["lesson?id=bitki-madde-tasinmasi", ".guide-section"],
    ["cheatsheets?topic=detail-344", ".cheat-section"],
    ["cheatsheets?topic=detail-349", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = page.locator(`${surface} figure[data-section-figure="${pressureFlowTitle}"]`);
    const svg = figure.getByRole("img");
    await expect(svg).toHaveAccessibleName(/ksilem.*kalburlu floem borusu/i);
    for (const [index, stage] of phloemPressureStages.entries()) {
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
      if (index === 2) {
        await expect(svg.getByText("Yüksek basınç", { exact: true })).toBeVisible();
        await expect(svg.getByText("Düşük basınç", { exact: true })).toBeVisible();
      }
      if (route === "lesson?id=ayt-iletim-doku") await captureStudyDiagram(page, svg, info.outputPath(`akis-${index}-320.png`));
      if (index < phloemPressureStages.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(svg.getByText("Şeker boşaltılır", { exact: true })).toBeVisible();
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
