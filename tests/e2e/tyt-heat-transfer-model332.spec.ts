import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("the heat story lets the learner reverse the direction and inspect equilibrium offline", async ({ page, context }) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("/#/academy?id=cay-bardaklarinin-dengesi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const model = page.locator('figure[data-section-figure="Isı nereye akar, denge ne zaman oluşur?"]');
  const drawing = model.getByRole("img");
  await expect(drawing).toBeVisible();
  const before = learning(await storage(page));
  const first = await drawing.innerHTML();
  await expect(model).toContainText("Net ısı aktarımı A’dan B’ye.");
  const next = model.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(model).toContainText("Net ısı aktarımı B’den A’ya.");
  expect(await drawing.innerHTML()).not.toBe(first);
  await next.press("Enter");
  await expect(model).toContainText("İki sıcaklık eşit. Net ısı aktarımı yok.");
  await expect(next).toBeDisabled();
  await expect(model.getByRole("button", { name: "Geri", exact: true })).toBeFocused();
  expect(learning(await storage(page))).toEqual(before);
});
