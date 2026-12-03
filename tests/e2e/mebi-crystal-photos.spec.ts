import { expect, test } from "@playwright/test";
import { crystalSamples, crystalSourceURL } from "../../src/learning/mebiCrystalSamples";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("opens each crystal specimen photo from its teaching section offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=katilar-viskozite", ".guide-section"], ["./#/cheatsheets?topic=detail-162", ".cheat-section"]]) {
    await page.goto(route);
    for (const sample of crystalSamples) {
      const part = page.locator(section).filter({ has: page.getByRole("heading", { name: sample.title, exact: true }) });
      const photo = part.getByRole("figure", { name: sample.title, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(560);
      await expect(part.getByRole("link", { name: new RegExp(sample.author) })).toHaveAttribute("href", crystalSourceURL(sample));
      await expect(part).toContainText(sample.actual);
    }
    const sample = crystalSamples[2];
    const open = page.locator(section).getByRole("button", { name: `${sample.title}: görseli büyüt`, exact: true });
    await open.press("Enter");
    const dialog = page.getByRole("dialog", { name: sample.title, exact: true });
    await expect(dialog.getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
