import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("the two election procedures and their evidence table open in the lesson and sheet offline", async ({ page, context }) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const before = learning(await storage(page));
  const title = "1946 ve 1950 seçimlerinde iki ayrı aşama";
  await page.goto("./#/lesson?id=ikinci-dunya-savasi-sonrasi");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: title, exact: true }).click();
  const figure = page.locator(`figure[data-section-figure="${title}"]`);
  await expect(figure.getByRole("img")).toHaveAccessibleName(/oy.*sayım/);
  await expect(figure).toContainText("21 Temmuz 1946. Oy verme: açık. Sayım: gizli.");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("14 Mayıs 1950. Oy verme: gizli. Sayım: açık.");

  await page.goto("./#/cheatsheets?topic=detail-249");
  const sheet = page.locator(".cheat-section").filter({ has: page.getByRole("heading", { name: title, exact: true }) });
  const table = sheet.getByRole("table");
  await expect(table.getByRole("row")).toHaveCount(3);
  const row = table.getByRole("row").filter({ hasText: "1950" });
  await expect(row.getByRole("cell").nth(1)).toHaveAccessibleName("Gizli");
  await expect(row.getByRole("cell").nth(2)).toHaveAccessibleName("Açık");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
