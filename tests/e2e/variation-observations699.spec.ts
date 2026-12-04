import { expect, test } from "@playwright/test";
import { appleMutationTitle, ladybirdVariationTitle, pepperVariationTitle, snailVariationTitle, tortoiseVariationTitle } from "../../src/learning/variationObservations";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("opens five variation observations and reads evidence limits offline", async ({ page, context }) => {
  test.setTimeout(100_000);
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
    const data = [
      [ladybirdVariationTitle, 1050, /koyu zemin üzerinde kırmızı/], [pepperVariationTitle, 1050, /arkada yeşil/],
      [snailVariationTitle, 1050, /koyu sarmal bantlar/], [appleMutationTitle, 710, /Fuji_Apple etiketi/],
      [tortoiseVariationTitle, 1050, /yan yana iki baş/],
    ] as const;
    for (const [title, width, alt] of data) {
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
    const evidence = page.locator(surface).filter({ has: page.getByRole("heading", { name: tortoiseVariationTitle, exact: true }) }).getByRole("table");
    await expect(evidence.getByRole("rowheader")).toHaveCount(5);
    await expect(evidence.getByRole("cell", { name: /genetik kanıtı ayrı araştır/ })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
