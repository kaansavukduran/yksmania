import { expect, test } from "@playwright/test";
import { bayezidPortraitExample, bayezidPortraitSource, bayezidPortraitTitle } from "../../src/learning/bayezidPortraitEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("reads Bayezid’s engraving and its date in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-kurulus-siyaseti"],
    [".cheat-section", "cheatsheets?topic=detail-233"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const name = `${bayezidPortraitTitle}: görseli büyüt`;
    const section = page.locator(reader).filter({ has: page.getByRole("button", { name, exact: true }) });
    const image = section.getByRole("button", { name, exact: true });
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.getByRole("img").evaluate((element: HTMLImageElement) => [element.naturalWidth, element.naturalHeight])).toEqual([1000, 1006]);
    await expect(section.locator(`a[href="${bayezidPortraitSource}"]`)).toContainText("Rijksmuseum");
    await image.press("Enter");
    const dialog = page.getByRole("dialog", { name: bayezidPortraitTitle, exact: true });
    await expect(dialog.getByRole("img")).toHaveAccessibleName(/Baiazete I/);
    if (reader === ".guide-section") await dialog.screenshot({ path: info.outputPath("bayezid-rijks.png"), animations: "disabled" });
    await page.keyboard.press("Escape");
    await expect(image).toBeFocused();
    const example = page.locator(".worked-example").filter({ hasText: bayezidPortraitExample.title });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.getByText(/hükümdarlığı 1389–1402 arasında/i)).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
