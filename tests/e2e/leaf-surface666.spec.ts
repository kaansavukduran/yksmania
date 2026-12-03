import { expect, test } from "@playwright/test";
import { glandularHairTitle, hairTableTitle, rootHairTitle, stemHairTitle, stomataPhotoTitle } from "../../src/learning/leafSurfaceObservations";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("opens the four stomata and hair observations and their comparison offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [href, surface] of [
    ["lesson?id=bitki-ortu-doku", ".guide-section"],
    ["cheatsheets?topic=detail-345", ".cheat-section"],
  ]) {
    await page.goto(`./#/${href}`);
    for (const [title, filename] of [[stomataPhotoTitle, "stoma"], [stemHairTitle, "govde"], [glandularHairTitle, "salgi"], [rootHairTitle, "emici"]]) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const opener = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => opener.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(880);
      await expect(section.getByRole("link", { name: "CC BY 4.0", exact: true })).toBeVisible();
      await opener.press("Enter");
      const viewer = page.getByRole("dialog", { name: title, exact: true });
      await expect(viewer.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await viewer.screenshot({ path: info.outputPath(`yuzey-${filename}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(opener).toBeFocused();
    }
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: hairTableTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("cell", { name: "Toprağa temas eden yüzeyi artırır", exact: true })).toBeVisible();
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
