import { expect, test } from "@playwright/test";
import { marblingDetailTitle, marblingProcessTitle, wisdomBalanceTitle } from "../../src/learning/mebiDensityObservations";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("opens documented marbling and historical balance images offline with keyboard focus return", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=madde-ozkutle"],
    [".cheat-section", "cheatsheets?topic=detail-115"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    for (const [title, height, credit, licence, url, alt] of [
      [marblingProcessTitle, 638, "Dosseman", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", /yeşil damlanın/],
      [marblingDetailTitle, 638, "Dosseman", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", /yeşil bir desen/],
      [wisdomBalanceTitle, 784, "Penn Libraries", "Kamu malı", "https://creativecommons.org/publicdomain/mark/1.0/", /birkaç kefe/],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate(el => [(el as HTMLImageElement).naturalWidth, (el as HTMLImageElement).naturalHeight])).toEqual([960, height]);
      await expect(section).toContainText(credit);
      await expect(section.getByRole("link", { name: licence, exact: true })).toHaveAttribute("href", url);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("img")).toHaveAccessibleName(alt);
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
      await expect(open).toBeFocused();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
