import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { beadExchangeTitle, transfer } from "../../src/learning/beadExchange";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("moves a bead, carries twice and reads the worked frames offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=sayi-basamaklari");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: beadExchangeTitle, exact: true }).press("Enter");

  const scene = page.locator(".bead-exchange");
  const button = (name: string) => scene.getByRole("button", { name, exact: true });
  const press = (name: string) => button(name).press("Enter");
  const image = scene.getByRole("img");
  const fits = async () => expect(await scene.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  await expect(image).toHaveAccessibleName("1 yüzlük, 8 onluk, 9 birlik. Toplam 189.");
  const bead = image.locator(".abacus-bead").last();
  const beadX = () => bead.evaluate(el => el.getBoundingClientRect().x);
  const beforeX = await beadX();
  await press("Birler");
  await expect(button("Birler")).toHaveAttribute("aria-pressed", "true");
  await expect(button("1 birlik ekle")).toBeDisabled();
  await press("Onlar");
  await expect.poll(beadX).toBeLessThan(beforeX);
  await expect(image).toHaveAccessibleName("1 yüzlük, 9 onluk, 8 birlik. Toplam 198.");
  await expect(scene).toContainText("189 − 1 + 10 = 198");
  await press("Geri al");
  await expect(scene).toContainText("Sayı 189 · 18 boncuk");
  await press("199 ile başla");
  await press("1 birlik ekle");
  await expect(scene).toContainText("Sayı 200 · 20 boncuk");
  await expect(button("Yüzler")).toBeDisabled();
  await expect(image.locator('[data-place="0"]')).toHaveCount(10);
  await press("10 birliği 1 onluk yap");
  await expect(image.locator('[data-place="1"]')).toHaveCount(10);
  await expect(scene).toContainText("Sayı 200 · 11 boncuk");
  await press("10 onluğu 1 yüzlük yap");
  await expect(scene).toContainText("Sayı 200 · 2 boncuk");
  await expect(image.locator(".abacus-bead")).toHaveCount(2);
  await expect(button("Birler")).toBeDisabled();
  await press("Geri al");
  await expect(button("10 onluğu 1 yüzlük yap")).toBeEnabled();

  const check = button("Yanıtımı kontrol et");
  const status = scene.getByRole("status");
  await expect(check).toBeDisabled();
  await press(transfer.choices[3].label);
  await expect(status).toBeEmpty();
  await check.press("Enter");
  await expect(status).toContainText(transfer.choices[3].why);
  const correct = transfer.choices[transfer.correct];
  await press(correct.label);
  await expect(scene).not.toContainText(correct.why);
  await expect(status).toBeEmpty();
  await check.press("Enter");
  await expect(status).toContainText(correct.why);
  await press(transfer.choices[1].label);
  await expect(status).toBeEmpty();
  await fits();

  await page.goto("./#/cheatsheets?topic=detail-199");
  const sheet = page.locator(".cheat-section .bead-exchange");
  await expect(sheet.getByRole("img")).toHaveCount(5);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(5);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  for (const [i, count] of [18, 18, 20, 11, 2].entries()) {
    await expect(sheet.getByRole("img").nth(i).locator(".abacus-bead")).toHaveCount(count);
  }
  await expect(sheet).not.toContainText(correct.why);
  await fits();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
