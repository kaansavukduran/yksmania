import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const title = "Galvanik pilde kutuplar ve dış devre";

test("the Daniell model keeps both ion paths readable in the story and the separate cheat sheet offline", async ({ page, context }) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const before = learning(await storage(page));

  await page.goto("./#/academy?id=pilin-iki-ayri-koridoru");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const figure = page.locator(`figure[data-section-figure="${title}"]`);
  await expect(figure.getByRole("img")).toHaveAccessibleName(/NO₃⁻ ve K⁺ yollarını/);
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(figure).toContainText("Elektron dış devrede anottan katoda");
  await next.press("Enter");
  await expect(figure).toContainText("NO₃⁻ soldaki Zn anot kabına, K⁺ sağdaki Cu katot kabına gider");

  await page.goto("./#/cheatsheets?topic=detail-440");
  const sheet = page.locator(".cheat-section").filter({ has: page.getByRole("heading", { name: title, exact: true }) });
  const sheetNext = sheet.getByRole("button", { name: "İleri", exact: true });
  await sheetNext.press("Enter");
  await sheetNext.press("Enter");
  await expect(sheet.locator("figure")).toContainText("Zn²⁺ oluşumuyla artan pozitif yükü nitrat dengeler");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});

test("the topic question panels link directly to the verified ÖSYM pages", async ({ page }) => {
  await page.goto("./#/topic?id=topic-tyt-geo-daire-040&mode=questions");
  const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const pageLink = patterns.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)", exact: true });
  await expect(pageLink.and(page.locator('a[href$="TYT_01072018.pdf#page=32"]'))).toBeVisible();

  await page.goto("./#/topic?id=topic-tyt-geo-cokgenler-032&mode=questions");
  await expect(pageLink.and(page.locator('a[href$="#page=28"]'))).toBeVisible();
});
