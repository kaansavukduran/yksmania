import { expect, test } from "@playwright/test";
import { ambulanceLetteringExample, ambulanceLetteringPhotoTitle, ambulanceLetteringTitle } from "../../src/learning/mebiAmbulanceLettering";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("opens the ambulance photograph and its reflected lettering in both readers offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=duzlem-ayna"],
    [".cheat-section", "cheatsheets?topic=detail-133"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: ambulanceLetteringTitle, exact: true }) });
    const open = section.getByRole("button", { name: `${ambulanceLetteringPhotoTitle}: görseli büyüt`, exact: true });
    const image = open.getByRole("img");
    await expect.poll(() => image.evaluate(element => [(element as HTMLImageElement).naturalWidth, (element as HTMLImageElement).naturalHeight])).toEqual([614, 476]);
    await expect(section.getByRole("link", { name: "CC BY-SA 2.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-sa/2.0/");
    await open.press("Enter");
    const dialog = page.getByRole("dialog", { name: ambulanceLetteringPhotoTitle, exact: true });
    await expect(dialog.getByRole("img")).toHaveAccessibleName(/yatay yansıma ile AMBULANCE/);
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: ambulanceLetteringExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.getByRole("button", { name: `${ambulanceLetteringPhotoTitle}: görseli büyüt`, exact: true })).toBeVisible();
      await expect(solution).toContainText("Harflerin de aynalanmış biçimleri kullanılmalıdır.");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
