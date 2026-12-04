import { expect, test } from "@playwright/test";
import { brassicaForms, brassicaSelectionTitle, herdingDogTitle, insectSelectionTitle, kohlrabiStemTitle, pointingDogTitle, thoroughbredRaceTitle } from "../../src/learning/selectionObservations";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("counts selected individuals and compares six crop organs offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=canlilar-ve-cevre", ".guide-section"],
    ["cheatsheets?topic=detail-357", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const insect = page.locator(`${surface} figure[data-section-figure="${insectSelectionTitle}"]`);
    for (const [step, share] of ["2/10 = %20", "2/4 = %50", "4/8 = %50"].entries()) {
      await expect(insect.getByRole("img").getByText(`Dirençli payı ${share}`, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, insect.getByRole("img"), info.outputPath(`secim-${step}-320.png`));
      if (step < 2) await insect.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    const crop = page.locator(`${surface} figure[data-section-figure="${brassicaSelectionTitle}"]`);
    const svg = crop.getByRole("img");
    for (const [index, form] of brassicaForms.entries()) {
      await expect(crop.getByText(form.explanation, { exact: true })).toBeVisible();
      if (index === 1) await expect(svg.getByText("Kalın gövde", { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath(`lahana-${index}-320.png`));
      if (index < brassicaForms.length - 1) await crop.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: brassicaSelectionTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(6);
    await expect(table.getByRole("cell", { name: "Kalınlaşmış gövde", exact: true })).toBeVisible();
    for (const [title, width, alt] of [
      [kohlrabiStemTitle, 1050, /mor alabaş gövdesi/], [herdingDogTitle, 1024, /Border Collie/],
      [pointingDogTitle, 852, /kıyıda ayakta/i], [thoroughbredRaceTitle, 1050, /yan yana koşan üç at/],
    ] as const) {
      const open = page.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      const thumb = open.getByRole("img");
      await expect.poll(() => thumb.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await expect(thumb).toHaveAccessibleName(alt);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
