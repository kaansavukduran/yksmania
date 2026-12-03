import { expect, test } from "@playwright/test";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test("draws what each chemistry card gives and reveals the correction only after help is saved", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "kimyasal-turler-lewis", search: "Kimyasal türler" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const advance = async () => {
    await page.locator(".answer-options .answer").first().click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  };
  for (let index = 0; index < 4; index++) await advance();
  const drawn = page.getByRole("figure", { name: "Verilen O–C–O çizimi", exact: true });
  await expect(drawn.locator("svg .source-figure-point")).toHaveCount(12);
  const result = page.getByRole("figure", { name: "İki yalnız çift ortaklaştırıldı", exact: true });
  const hint = page.getByRole("figure", { name: "Bütçeyi ve merkez çevresini ayrı say", exact: true });
  await expect(result).toHaveCount(0);
  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(hint).toBeVisible();
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
  await page.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(3);
  await expect(result).toHaveCount(0);
  await page.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(4);
  await expect(result.locator("svg .source-figure-point")).toHaveCount(8);
  await result.getByRole("img").screenshot({ path: info.outputPath("co2-mobile.png") });
  expect(learning({ ...await storage(page), draft: before.draft })).toEqual(learning(before));
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(result).toBeVisible();
  for (let index = 0; index < 3; index++) await advance();
  const radical = page.getByRole("figure", { name: "Verilen N=O çizimi", exact: true });
  await expect(radical.locator("svg .source-figure-point")).toHaveCount(7);
  const local = page.getByRole("figure", { name: "Tek nokta ve yerel çevre", exact: true });
  await expect(local).toHaveCount(0);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  for (const level of [2, 3, 4, 5]) {
    await expect(local).toHaveCount(0);
    await page.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(level);
  }
  await expect(local.getByRole("img")).toHaveAccessibleDescription(/N çevresinde yedi, O çevresinde sekiz/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
