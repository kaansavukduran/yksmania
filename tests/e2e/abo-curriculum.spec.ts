import { expect, test } from "@playwright/test";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test("AB0 çaprazlaması ve iki antijen metin ve şekille derste ve Kopya Kağıdı’nda okunur", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  await openCourse(page, { lesson: "mendelden-sapmalar", search: "Mendel'den Sapmalar", title: "Mendel’den sapmalar: baskınlık biçimi ve bağlılık" });
  await expect(page.getByText(/AB grubundaki bir alyuvarın yüzeyinde/).first()).toBeVisible();
  const title = "AB kan grubunda iki antijeni bul";
  const guideExample = page.locator(".worked-example").first();
  await expect(guideExample.locator(":scope > summary")).toHaveText(title);
  await guideExample.locator(":scope > summary").press("Enter");
  await guideExample.getByRole("button", { name: "İlk adımı göster" }).press("Enter");
  const cross = guideExample.locator('[data-section-figure="Çaprazlamada antikoru gamete koyma"]');
  await expect(cross.getByRole("img")).toBeVisible();
  await expect(cross).toContainText("A 1/4, B 1/4, AB 1/4, O 1/4.");
  await cross.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(cross).toContainText("A 1/2, B 1/2, AB 0, O 0.");

  await page.getByRole("button", { name: "Menüyü aç", exact: true }).click();
  await page.locator(".sidebar").getByRole("button", { name: "Kopya Kağıtları", exact: true }).click();
  await page.getByRole("textbox", { name: "Ders veya konu ara" }).fill("Mendel’den Sapmalar");
  await page.getByRole("button", { name: /Mendel.den Sapmalar/, exact: false }).click();
  const sheetExample = page.locator(".worked-example").first();
  await expect(sheetExample.locator(":scope > summary")).toHaveText(title);
  await sheetExample.locator(":scope > summary").press("Enter");
  await sheetExample.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  const antigens = sheetExample.locator('[data-section-figure="Antijen alyuvar, antikor plazmada"]');
  await expect(antigens.getByRole("img")).toBeVisible();
  await expect(antigens).toContainText("A antijeni: üçgen");
  await expect(antigens).toContainText("B antijeni: kare");
  await antigens.getByRole("img").screenshot({ path: info.outputPath("ab0-antijenleri-320.png") });

  const supplemental = page.locator(".worked-example").filter({ has: page.getByText("Pembe çiçek", { exact: true }) });
  await supplemental.locator(":scope > summary").press("Enter");
  await expect(supplemental.getByText(/^Ek pratik\. Eksik baskınlık/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
