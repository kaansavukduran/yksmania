import { expect, test } from "@playwright/test";
import { meristemRootPhotoTitle, meristemShootPhotoTitle } from "../../src/learning/meristemMicroscopeEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("loads licensed root and shoot micrographs offline and allows keyboard zoom", async ({ page, context }, info) => {
  test.setTimeout(95_000);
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
    for (const [title, key, licence] of [
      [meristemRootPhotoTitle, "kok", "CC0 1.0"],
      [meristemShootPhotoTitle, "surgun", "CC BY-SA 4.0"],
    ]) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      const thumbnail = open.getByRole("img");
      await expect.poll(() => thumbnail.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(950);
      await expect(section.getByRole("link", { name: licence, exact: true })).toBeVisible();
      await open.press("Enter");
      const viewer = page.getByRole("dialog", { name: title, exact: true });
      await expect(viewer.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await viewer.getByRole("button", { name: "Görseli büyüt", exact: true }).press("Enter");
      await expect(viewer.getByLabel("Görsel yakınlaştırması", { exact: true })).toHaveText("%150");
      await expect(viewer.getByRole("img")).toBeVisible();
      if (surface === ".guide-section") await viewer.screenshot({ path: info.outputPath(`meristem-${key}-320.png`) });
      await viewer.getByRole("button", { name: "Kapat", exact: true }).press("Escape");
      await expect(open).toBeFocused();
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect.poll(() => page.locator(".cheat-section").getByRole("button", { name: `${meristemShootPhotoTitle}: görseli büyüt`, exact: true })
    .getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(950);
  await page.goto("./#/academy?id=meristemin-uzayan-ve-kalinlasan-cetveli");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  await page.locator(".academy-stage summary").filter({ hasText: meristemRootPhotoTitle }).press("Enter");
  await expect(page.getByRole("button", { name: `${meristemRootPhotoTitle}: görseli büyüt`, exact: true }).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
