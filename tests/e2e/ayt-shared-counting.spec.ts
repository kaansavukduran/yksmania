import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("AYT Matematik ortak konulara klavyeyle ve çevrimdışı geçer", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const menu = page.getByRole("button", { name: "Menüyü aç", exact: true });
  if (await menu.isVisible()) await menu.click();
  await page.locator(".sidebar").getByRole("button", { name: "Konu Anlatımı", exact: true }).click();
  const shared = page.getByRole("navigation", { name: "TYT ile ortak konular" });
  await expect(shared).toHaveCount(0);
  await page.getByRole("button", { name: "AYT", exact: true }).press("Enter");
  const math = page.locator(".subject-panel").filter({ has: page.getByRole("heading", { name: "Matematik", exact: true }) });
  await math.locator(".subject-header").press("Enter");
  await expect(shared.getByRole("link")).toHaveText([
    "Permütasyon", "Tekrarlı permütasyon", "Kombinasyon", "Binom açılımı", "Olasılık",
  ]);
  await shared.screenshot({ path: info.outputPath("ayt-ortak-konular-320.png") });
  const search = page.getByRole("textbox", { name: "Ders veya konu ara" });
  await search.fill("matematik");
  await expect(shared.getByRole("link")).toHaveCount(5);
  await search.fill("sayma");
  await expect(shared.getByRole("link")).toHaveCount(4);
  await search.fill("fonksiyon");
  await expect(shared).toHaveCount(0);
  await search.fill("olasılık");
  const probability = shared.getByRole("link", { name: "Olasılık", exact: true });
  await expect(shared.getByRole("link")).toHaveCount(1);
  await expect(probability).toHaveAttribute("href", "#/topic?id=topic-tyt-mat-olasilik-kaynak-036");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await probability.press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: "Olasılık", exact: true })).toBeVisible();
  await expect(page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?" })).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
