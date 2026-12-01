import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("TYT Kimya buhar dengesi ve bağıl nem çevrimdışı gezinirken öğrenme kaydı üretmez", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 360, height: 830 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  await page.goto("./#/academy?id=buhar-kabinda-iki-yon");
  await expect(page.getByRole("heading", { name: "Buhar Kabında İki Yön" })).toBeVisible();
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  const vapor = page.locator('[data-section-figure="Kapalı kapta ters olay birikir"]');
  const graph = vapor.getByRole("img");
  await expect(graph).toBeVisible();
  const start = await graph.innerHTML();
  await expect(vapor.locator(".sf-readout")).toContainText("yoğuşma hızı sıfırdır");
  const advance = vapor.getByRole("button", { name: "İleri", exact: true });
  await advance.press("Enter");
  await expect(vapor.locator(".sf-readout")).toContainText("buhar miktarı hâlâ artar");
  await advance.press("Enter");
  await expect(vapor.locator(".sf-readout")).toContainText("eşit ve sıfırdan büyüktür");
  await expect.poll(() => graph.innerHTML()).not.toBe(start);

  await page.goto("./#/lesson?id=kaynama-bagil-nem");
  const reader = page.locator(".guided-reader");
  const contents = reader.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await reader.getByRole("button", { name: "Nem, su buharının bilgisidir", exact: true }).click();
  const humidity = reader.locator('[data-section-figure="Nem, su buharının bilgisidir"]');
  const vaporPressure = humidity.getByRole("img").getByText("11,9 mmHg", { exact: true });
  await expect(vaporPressure).toBeVisible();
  await expect(humidity.locator(".sf-readout")).toContainText("= %50");
  await humidity.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(vaporPressure).toBeVisible();
  await expect(humidity.locator(".sf-readout")).toContainText("= %12,9");
  await expect(humidity.locator("figcaption")).toContainText("su buharı mol kesri de değişmez");
  expect(learning(await storage(page))).toEqual(before);
});
