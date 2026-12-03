import { expect, test } from "@playwright/test";
import { appleStemTitle, daisyStemTitle, potatoStemTitle, stemNodeTitle, wheatStemTitle } from "../../src/learning/stemHabitEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("examines four different stems and models node intervals offline", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=ayt-govde-yapisi", ".guide-section"],
    ["cheatsheets?topic=detail-347", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    for (const [title, name, width] of [
      [wheatStemTitle, "bugday", 585],
      [daisyStemTitle, "papatya", 780],
      [appleStemTitle, "elma", 780],
      [potatoStemTitle, "patates", 780],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await open.press("Enter");
      const viewer = page.getByRole("dialog", { name: title, exact: true });
      await expect(viewer.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await viewer.screenshot({ path: info.outputPath(`govde-${name}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
    const nodes = page.locator(`${surface} figure[data-section-figure="${stemNodeTitle}"]`);
    await nodes.getByRole("slider", { name: "Düğüm sayısı", exact: true }).press("End");
    await expect(nodes.getByText("8 ardışık düğüm arasında 8 − 1 = 7 tam aralık vardır.", { exact: true })).toBeVisible();
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
