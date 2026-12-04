import { expect, test } from "@playwright/test";
import { earlyDevelopmentStages, earlyDevelopmentTitle, fetalUltrasoundTitle } from "../../src/learning/earlyDevelopmentTimeline";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows early development and opens a real ultrasound offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface] of [
    ["lesson?id=ureme-embriyonik-gelisim", ".guide-section"],
    ["cheatsheets?topic=detail-325", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = page.locator(`${surface} figure[data-section-figure="${earlyDevelopmentTitle}"]`);
    const diagram = figure.getByRole("img");
    for (const [index, stage] of earlyDevelopmentStages.entries()) {
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath(`development-${index}-320.png`));
      if (index < earlyDevelopmentStages.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    const photo = page.locator(surface).getByRole("button", { name: `${fetalUltrasoundTitle}: görseli büyüt`, exact: true });
    await expect.poll(() => photo.getByRole("img").evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(409);
    await photo.press("Enter");
    const dialog = page.getByRole("dialog", { name: fetalUltrasoundTitle, exact: true });
    await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
    await expect(dialog.getByRole("img")).toHaveAccessibleName(/4D ultrason/);
    if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath("fetal-ultrasound-320.png") });
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();
  }
  expect(learning(await storage(page))).toEqual(before);
});
