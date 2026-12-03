import { expect, test } from "@playwright/test";
import { lewisStructureComparisonTitle } from "../../src/learning/lewisBudgetMethods";
import { naclCellTitle } from "../../src/learning/mebiNaClCell";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("runs the added visual investigations inside the original chemistry episodes offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [title, extra, answer] of [
    ["Lewis Çiftlerinin Gişesi", lewisStructureComparisonTitle, "1"],
    ["Zıt Yüklerin Çekim Salonunda", naclCellTitle, "İyonlar arasındaki elektrostatik çekim"],
  ] as const) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
    const aside = page.locator(".academy-stage details").filter({ has: page.getByText(extra, { exact: true }) });
    const figure = aside.locator(`figure[data-section-figure="${extra}"]`);
    await expect(figure).toBeHidden();
    await aside.locator("summary").press("Enter");
    if (extra === lewisStructureComparisonTitle) {
      await figure.getByRole("button", { name: "CO₂", exact: true }).press("Enter");
      await expect(figure).toContainText("Toplam 16 değerlik elektronu");
    } else {
      await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure).toContainText("Merkezdeki Na⁺ için altı Cl⁻ komşu");
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(page.getByRole("button", { name: "Göreve geç", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç", exact: true }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir", exact: true }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön", exact: true }).click();
  }
  await expect(page.getByText("2 / 535 hikâye bölümü tamamlandı", { exact: true })).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
