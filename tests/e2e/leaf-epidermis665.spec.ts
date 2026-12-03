import { expect, test } from "@playwright/test";
import { lowerEpidermisTitle, upperEpidermisTitle } from "../../src/learning/leafEpidermisEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("reads both sides of the leaf under magnification offline", async ({ page, context }, info) => {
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
    for (const [title, side] of [[upperEpidermisTitle, "ust"], [lowerEpidermisTitle, "alt"]]) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const opener = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      const photo = opener.getByRole("img");
      await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(970);
      await expect(section.getByRole("link", { name: "CC0 1.0", exact: true })).toBeVisible();
      await opener.press("Enter");
      const viewer = page.getByRole("dialog", { name: title, exact: true });
      await expect(viewer.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await viewer.screenshot({ path: info.outputPath(`epidermis-${side}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(opener).toBeFocused();
    }
    await expect(page.locator(`${surface} figure[data-section-figure="Stoma: iki hücre ve aralarındaki açıklık"]`)).toBeVisible();
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
