import { expect, test } from "@playwright/test";
import { capillaryRiseTitle, leafEdgeDropsTitle, rootPressureSteps, rootPressureStepsTitle } from "../../src/learning/xylemCapillaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares three capillary heights, root pressure and leaf edge drops offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=bitki-madde-tasinmasi", ".guide-section"],
    ["cheatsheets?topic=detail-349", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const drawing = (title: string) => page.locator(`${surface} figure[data-section-figure="${title}"]`);
    const roots = drawing(rootPressureStepsTitle);
    for (const [index, step] of rootPressureSteps.entries()) {
      await expect(roots.getByText(step.detail, { exact: true })).toBeVisible();
      if (index < rootPressureSteps.length - 1) await roots.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    const capillaries = drawing(capillaryRiseTitle);
    const slider = capillaries.getByRole("slider", { name: "Temas açısı", exact: true });
    const diagram = capillaries.getByRole("img");
    await expect(diagram).toHaveAccessibleName(/Bir su kabına üç dik cam boru/);
    await expect(capillaries.getByText("0,25 mm yarıçaplı boru: 5,9 cm yükselme.", { exact: true })).toBeVisible();
    await expect(capillaries.getByText("1 mm yarıçaplı boru: 1,5 cm yükselme.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("kilcal-0-320.png"));
    for (let index = 0; index < 4; index++) await slider.press("ArrowRight");
    await expect(slider).toHaveValue("60");
    await expect(capillaries.getByText("0,25 mm yarıçaplı boru: 3 cm yükselme.", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(slider).toHaveValue("90");
    for (const radius of ["0,25", "0,5", "1"]) {
      await expect(capillaries.getByText(`${radius} mm yarıçaplı boru: 0 cm yükselme.`, { exact: true })).toBeVisible();
    }
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("kilcal-90-320.png"));

    const open = page.getByRole("button", { name: `${leafEdgeDropsTitle}: görseli büyüt`, exact: true });
    await expect.poll(() => open.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(900);
    await open.press("Enter");
    const dialog = page.getByRole("dialog", { name: leafEdgeDropsTitle, exact: true });
    await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
    if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath("damla-320.png") });
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
