import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("one binomial coefficient connects counting and powers in the offline lesson and sheet", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const selector = 'figure[data-section-figure="Aynı katsayının üç kullanımı"]';
  await page.goto("./#/lesson?id=tyt-mat-binom-kaynak-035");
  const section = page.locator(".guide-section").filter({ has: page.locator(selector) });
  await expect(section.getByRole("table")).toContainText("Ömer Hayyam");
  await expect(section.getByRole("table")).toContainText("Yang Hui");
  const lesson = section.locator(selector);
  await expect(lesson.getByRole("img")).toHaveAccessibleName(/Üstte işaretli iki komşudan/);
  await expect(lesson).toContainText("C(4, 2) = 3 + 3 = 6");
  await expect(lesson).toContainText("6 farklı diziliş çıkar");
  await lesson.getByRole("slider").press("ArrowRight");
  await expect(lesson).toContainText("C(5, 2) = 4 + 6 = 10");
  await lesson.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(lesson).toContainText("a³b² terimi 10 kez oluşur");

  await page.goto("./#/cheatsheets?topic=topic-tyt-mat-binom-kaynak-035");
  const sheet = page.locator(`.cheat-section ${selector}`);
  const sheetNext = sheet.getByRole("button", { name: "İleri", exact: true });
  await sheetNext.press("Enter");
  await sheetNext.press("Enter");
  await expect(sheet).toContainText("6 · 10² · 2² = 2.400");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
