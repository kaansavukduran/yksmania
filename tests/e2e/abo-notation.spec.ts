import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Kan grupları iki gösterimde aynı kalır ve tablo çevrimdışı erişilir", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = '[data-section-figure="AB0 bir lokus, üç yaygın alel"]';

  await page.goto("./#/lesson?id=kan-gruplari");
  const figure = page.locator(selector).first();
  await expect(figure.getByRole("img")).toContainText("AO");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure.getByRole("img")).toContainText("Iᴬi");
  await expect(figure.getByRole("img")).toContainText("IᴬIᴮ");
  await expect(figure).toContainText("AB: IᴬIᴮ. O: ii.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await figure.getByRole("img").screenshot({ path: info.outputPath("ab0-bilimsel-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-28");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Bilimsel gösterim", exact: true }) });
  await expect(table.getByRole("row")).toHaveCount(7);
  const group = table.getByRole("row").filter({ has: page.getByRole("cell", { name: "IᴬIᴮ", exact: true }) });
  await expect(group.getByRole("cell").nth(2)).toHaveAccessibleName("AB");
  const example = page.locator(".worked-example").filter({ hasText: "Iᴬi ve IᴬIᴮ hangi kan gruplarını gösterir?" });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  await page.goto("./#/academy?id=kan-labinin-uc-anahtari");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const activity = page.locator(selector);
  await activity.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(activity).toContainText("AB: IᴬIᴮ. O: ii.");
  await page.getByRole("button", { name: "Göreve geç", exact: true }).click();
  await expect(page.getByRole("radio", { name: "%25", exact: true })).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
