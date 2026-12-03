import { expect, test } from "@playwright/test";
import { stomaClosureSteps, stomaClosureTitle, sunkenPoreTitle, transpirationFactorsTitle } from "../../src/learning/stomaClosureEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows stomatal closure and locates a real sunken stoma offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=stoma-nodul-mikoriza", ".guide-section"],
    ["cheatsheets?topic=detail-350", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const figure = page.locator(`${surface} figure[data-section-figure="${stomaClosureTitle}"]`);
    const svg = figure.getByRole("img");
    for (const [index, step] of stomaClosureSteps.entries()) {
      await expect(figure.getByText(step.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath(`kapanma-${index}-320.png`));
      if (index < stomaClosureSteps.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await expect(svg.getByText("Kapalı gözenek", { exact: true })).toBeVisible();
    const open = page.getByRole("button", { name: `${sunkenPoreTitle}: görseli büyüt`, exact: true });
    const thumb = open.getByRole("img");
    await expect.poll(() => thumb.evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight])).toEqual([1200, 676]);
    await expect(thumb).toHaveAccessibleName(/400 kat büyütülmüş/);
    await open.press("Enter");
    const dialog = page.getByRole("dialog", { name: sunkenPoreTitle, exact: true });
    await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
    if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath("gomulu-320.png") });
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: transpirationFactorsTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(2);
    await expect(table.getByRole("rowheader", { name: "Çevre", exact: true })).toBeVisible();
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
