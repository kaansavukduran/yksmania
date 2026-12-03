import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("lists historical TYT records with their related AYT lessons and actual source pages", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/courses");

  const subject = page.locator(".subject-panel").filter({ has: page.getByRole("heading", { name: /^Matematik$/ }) });
  await subject.locator(".subject-header").click();
  await subject.getByText("ÖSYM sıklık haritası", { exact: true }).press("Enter");
  const map = subject.getByRole("region", { name: "ÖSYM sıklık haritası" });
  await expect(map.getByText(/Derse bağlanmamış/)).toHaveCount(0);
  const summary = map.getByText("İlgili AYT dersine bağlı 9 geçmiş TYT sorusu", { exact: true });
  await summary.press("Enter");
  const list = map.locator(".osym-unlinked");
  await expect(list.getByRole("listitem")).toHaveCount(9);
  for (const row of await list.getByRole("listitem").all()) {
    await expect(row.getByRole("link", { name: /ÖSYM · sayfa/ })).toHaveAttribute("href", /dokuman\.osym\.gov\.tr.*#page=\d+$/);
    await expect(row.getByRole("link", { name: /İlgili konuyu çalış/ }).first()).toHaveAttribute("href", /^#\/topic\?id=detail-/);
  }
  const bridge = list.getByRole("link", { name: /İlgili konuyu çalış/ }).first();
  await bridge.press("Enter");
  await expect(page).toHaveURL(/#\/topic\?id=detail-/);
  await expect(page.getByRole("region", { name: "TYT’de bu konu daha önce nasıl soruldu?" })).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
