import { expect, test } from "@playwright/test";
import { antherSectionTitle, flowerAnatomyTitle, lilyOrgansTitle } from "../../src/learning/flowerAntherEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows flower anatomy and opens real anther images offline in both readers", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=cicek-yapisi-ureme", ".guide-section"],
    ["cheatsheets?topic=detail-354", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const figure = page.locator(`${surface} figure[data-section-figure="${flowerAnatomyTitle}"]`);
    const diagram = figure.getByRole("img");
    for (const [index, label] of ["Çiçek sapı", "Başçık", "Tepecik"].entries()) {
      await expect(diagram.getByText(label, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath(`cicek-${index}-320.png`));
      if (index < 2) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    for (const [title, width, alt] of [[lilyOrgansTitle, 1000, /kırmızı/], [antherSectionTitle, 885, /iki yanında ikişer/]] as const) {
      const open = page.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      const thumb = open.getByRole("img");
      await expect.poll(() => thumb.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await expect(thumb).toHaveAccessibleName(alt);
      await open.press("Enter");
      const picture = page.getByRole("dialog", { name: title, exact: true });
      await expect(picture.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await picture.screenshot({ path: info.outputPath(`gozlem-${width}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
