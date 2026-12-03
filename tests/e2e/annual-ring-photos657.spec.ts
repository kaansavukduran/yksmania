import { expect, test } from "@playwright/test";
import { annualRingTitle, annualRingsPhotoTitle, earlywoodPhotoTitle } from "../../src/learning/woodGrowthEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("compares the two scales of observed wood and the ring model offline", async ({ page, context }, info) => {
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
    const model = page.locator(surface).filter({ has: page.getByRole("heading", { name: annualRingTitle, exact: true }) });
    const periods = model.getByRole("slider", { name: /Büyüme dönemi/ });
    await periods.press("Home");
    await expect(model.getByText(/1 erken \+ geç odun çifti/)).toBeVisible();
    await periods.press("End");
    await expect(model.getByText(/5 erken \+ geç odun çifti/)).toBeVisible();
    for (const [title, media, licence] of [
      [earlywoodPhotoTitle, "hucre", "Kamu malı"],
      [annualRingsPhotoTitle, "govde", "CC BY-SA 2.5"],
    ]) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(950);
      await expect(section.getByRole("link", { name: licence, exact: true })).toBeVisible();
      await open.press("Enter");
      const viewer = page.getByRole("dialog", { name: title, exact: true });
      await viewer.getByRole("button", { name: "Görseli büyüt", exact: true }).press("Enter");
      const zoom = viewer.getByLabel("Görsel yakınlaştırması", { exact: true });
      await expect(zoom).toHaveText("%150");
      await expect.poll(() => zoom.evaluate((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        const text = range.getBoundingClientRect();
        const box = element.getBoundingClientRect();
        return text.left >= box.left - 1 && text.right <= box.right + 1;
      })).toBe(true);
      if (surface === ".guide-section") await viewer.screenshot({ path: info.outputPath(`odun-${media}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect.poll(() => page.getByRole("button", { name: `${annualRingsPhotoTitle}: görseli büyüt`, exact: true }).getByRole("img")
    .evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(950);
  expect(learning(await storage(page))).toEqual(before);
});
