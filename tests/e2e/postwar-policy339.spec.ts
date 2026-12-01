import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("postwar policy and economic pathways stay readable and unscored offline", async ({ page, context }) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const before = learning(await storage(page));
  const timelineTitle = "Savaş sonrasında yardım, kurum ve ittifakı ayır";
  const economyTitle = "Dış destekten tarıma ve ulaşım ağına";

  await page.goto("./#/lesson?id=ikinci-dunya-savasi-sonrasi");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: timelineTitle, exact: true }).click();
  const timeline = page.locator(`figure[data-section-figure="${timelineTitle}"]`);
  await expect(timeline.getByRole("img")).toHaveAccessibleName(/Savunma ittifakları/);
  await expect(timeline).toContainText("12 Mart 1947 · Truman Doktrini");
  const next = timeline.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await next.press("Enter");
  await expect(timeline).toContainText("13 Nisan 1950");
  await next.press("Enter");
  await next.press("Enter");
  await expect(timeline).toContainText("18 Şubat 1952");

  await page.goto("./#/cheatsheets?topic=detail-249");
  const sheet = page.locator(".cheat-section").filter({ has: page.getByRole("heading", { name: economyTitle, exact: true }) });
  await expect(sheet.getByRole("table").getByRole("row")).toHaveCount(3);
  await expect(sheet.locator("figure")).toContainText("iş olanakları, toprağa erişim ve geçim koşulları");
  await sheet.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(sheet.locator("figure")).toContainText("karayolu yatırımları öncelik kazandı");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
