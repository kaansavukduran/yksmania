import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("two right triangle models are readable and keyboard-operable in the lesson and sheet offline", async ({ page, context }) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const before = learning(await storage(page));
  const projectionTitle = "Dikme ayağını koordinat düzleminde bul";
  const proofTitle = "Dört dik üçgenden Pisagor bağıntısı";

  await page.goto("./#/lesson?id=tyt-geo-dik-ucgen-031");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: projectionTitle, exact: true }).click();
  const coordinates = page.locator(`figure[data-section-figure="${projectionTitle}"]`);
  await expect(coordinates.getByRole("img")).toHaveAccessibleName(/yatay eksende/);
  await expect(coordinates).toContainText("H ≈ (3,84; 2,88)");
  await coordinates.getByRole("slider").press("End");
  await expect(coordinates).toContainText("C(0; 12). H ≈ (4,8; 2,4)");

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031");
  const sheetProof = page.locator(".cheat-section").filter({ has: page.getByRole("heading", { name: proofTitle, exact: true }) });
  const next = sheetProof.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(sheetProof.locator("figure")).toContainText("Dördü toplam 96 br²");
  await next.press("Enter");
  await expect(sheetProof.locator("figure")).toContainText("(6 + 8)² − 2 · 6 · 8 = 100 br²");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
