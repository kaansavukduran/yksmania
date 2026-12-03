import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const scheduleTitle = "Tam haftayı ayır, kalan günleri izle";
const thresholdTitle = "Birikimin hedefe ilk ulaştığı günü bul";
const offsetTitle = "Gece yarısı geçilince günü de değiştir";
const overlapTitle = "Aynı anda yürüyen işleri şeritte say";

test("reads a weekly schedule, threshold, midnight crossing and intervals offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=sayi-problemleri", ".guide-section"],
    ["./#/cheatsheets?topic=detail-210", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = (title: string) => `${section} figure[data-section-figure="${title}"]`;
    const schedule = page.locator(scope(scheduleTitle));
    await expect(schedule).toContainText("Pazar, Pazartesi, Salı");
    await expect(schedule).toContainText("31 günde 18 Matematik ve 23 Fen");
    await schedule.getByRole("button", { name: "Pazartesi", exact: true }).press("Enter");
    await expect(schedule).toContainText("31 günde 19 Matematik ve 22 Fen");

    const threshold = page.locator(scope(thresholdTitle));
    await expect(threshold).toContainText("Önceki gün 54 kart, 9. gün 63 kart");
    await expect(threshold).toContainText("İlk hedef günü: Cumartesi");
    await threshold.getByRole("button", { name: "Pazartesi", exact: true }).press("Enter");
    await expect(threshold).toContainText("İlk hedef günü: Çarşamba");
    await threshold.getByRole("slider", { name: /Hedef/ }).press("Home");
    await expect(threshold).toContainText("Önceki gün 24 kart, 5. gün 30 kart");

    const offset = page.locator(scope(offsetTitle));
    await expect(offset).toContainText("10 saat 45 dakika önce: Çarşamba 21:35");
    await offset.getByRole("slider", { name: /Geriye alınan saat/ }).press("End");
    await expect(offset).toContainText("168 saat 0 dakika önce: Perşembe 08:20");
    await expect(offset).toContainText("7 gün sınırı geçildi");

    const overlap = page.locator(scope(overlapTitle));
    await expect(overlap).toContainText("Üç iş birlikte 12 dakika. Yalnız bir iş 12 dakika.");
    await expect(overlap).toContainText("İlk başlangıçtan son bitişe 40 dakika");
    await overlap.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(overlap).toContainText("Üç iş birlikte 12 dakika. Yalnız bir iş 28 dakika.");
    await expect(overlap).toContainText("İlk başlangıçtan son bitişe 48 dakika");

    for (const title of [scheduleTitle, thresholdTitle, offsetTitle, overlapTitle]) {
      expect(await page.evaluate(svgLayoutAudit, { scope: scope(title), figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }

  await page.goto("./#/academy?id=sira-tutan-parantez");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  await page.locator(".academy-example > summary").filter({ hasText: scheduleTitle }).press("Enter");
  await expect(page.locator(`.academy-example figure[data-section-figure="${scheduleTitle}"]`)).toContainText("31 günde 18 Matematik ve 23 Fen");
  expect(learning(await storage(page))).toEqual(before);
});
