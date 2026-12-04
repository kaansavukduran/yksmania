import { expect, test } from "@playwright/test";
import { nkContactPhotoTitle } from "../../src/learning/innateDefenseEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("shows an authentic NK cell contact image and its credit offline", async ({ page, context }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=bagisiklik-sistemi"],
    [".cheat-section", "cheatsheets?topic=detail-315"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: nkContactPhotoTitle, exact: true }) });
    await expect(section.getByRole("link", { name: "Stinchcombe ve ark. · NK hücresi temas kesiti", exact: true })).toBeVisible();
    await expect(section.getByRole("link", { name: "CC BY 2.0", exact: true })).toHaveAttribute("href", "https://creativecommons.org/licenses/by/2.0/");
    await expect.poll(() => section.getByRole("img").evaluate((picture: HTMLImageElement) => [picture.naturalWidth, picture.naturalHeight])).toEqual([600, 350]);
    const zoom = section.getByRole("button", { name: /görseli büyüt/ });
    await zoom.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(zoom).toBeFocused();
  }
  expect(learning(await storage(page))).toEqual(before);
});
