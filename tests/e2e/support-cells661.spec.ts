import { expect, test } from "@playwright/test";
import { pearSclereidTitle, sunflowerFiberTitle } from "../../src/learning/supportCellEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("compares stone cells and support fibers in offline lessons and sheets", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [href, surface] of [
    ["lesson?id=ayt-temel-doku", ".guide-section"],
    ["cheatsheets?topic=detail-343", ".cheat-section"],
  ]) {
    await page.goto(`./#/${href}`);
    const comparison = page.locator(surface).filter({ has: page.getByRole("heading", { name: "Üç dokuyu karşılaştırma ölçütü", exact: true }) });
    const table = comparison.getByRole("table");
    await expect(table.getByRole("columnheader", { name: "Sklerenkima", exact: true })).toBeVisible();
    await expect(table.getByRole("cell", { name: "Ligninle güçlenen kalın ikincil çeper", exact: true })).toBeVisible();
    for (const [title, key] of [[pearSclereidTitle, "armut"], [sunflowerFiberTitle, "aycicegi"]]) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(950);
      await expect(section.getByRole("link", { name: "CC0 1.0", exact: true })).toBeVisible();
      await open.press("Enter");
      const viewer = page.getByRole("dialog", { name: title, exact: true });
      await expect(viewer.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await viewer.screenshot({ path: info.outputPath(`destek-${key}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
