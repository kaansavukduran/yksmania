import { expect, test } from "@playwright/test";
import { guardCellDetailSteps, guardCellDetailTitle, poreMicrographTitle } from "../../src/learning/stomaFormEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares measured stomatal apertures and labeled guard cell anatomy offline", async ({ page, context }, info) => {
  test.setTimeout(105_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const labels = ["Bekçi hücresi", "Kalın iç çeper", "Kloroplast"];

  for (const [route, surface] of [
    ["lesson?id=stoma-nodul-mikoriza", ".guide-section"],
    ["cheatsheets?topic=detail-350", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const open = page.getByRole("button", { name: `${poreMicrographTitle}: görseli büyüt`, exact: true });
    const thumb = open.getByRole("img");
    await expect.poll(() => thumb.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(1200);
    await expect(thumb).toHaveAccessibleName(/3 mikrometreyi/);
    await open.press("Enter");
    const dialog = page.getByRole("dialog", { name: poreMicrographTitle, exact: true });
    await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
    if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath("mikroskop-320.png") });
    for (let index = 0; index < 4; index++) {
      await dialog.getByRole("button", { name: "Görseli büyüt", exact: true }).press("Enter");
    }
    await expect(dialog.getByLabel("Görsel yakınlaştırması")).toHaveText("%300");
    const scroller = dialog.locator(".source-figure-scroll");
    await scroller.press("ArrowRight");
    await expect.poll(() => scroller.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();

    const figure = page.locator(`${surface} figure[data-section-figure="${guardCellDetailTitle}"]`);
    const svg = figure.getByRole("img");
    for (const [index, step] of guardCellDetailSteps.entries()) {
      await expect(figure.getByText(step.detail, { exact: true })).toBeVisible();
      await expect(svg.getByText(labels[index], { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath(`stoma-${index}-320.png`));
      if (index < guardCellDetailSteps.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
