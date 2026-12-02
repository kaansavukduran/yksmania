import { expect, test } from "@playwright/test";
import { prepare, storage } from "./helpers/revisedCourse";

test("çözelti tablosunu önce, tanecik işlemlerini yardım kaydından sonra gösterir", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = await storage(page);
  await page.goto("./#/lesson?id=koligatif-ayirma");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const stem = page.getByRole("figure", { name: "İki çözeltinin verilenleri", exact: true });
  const hint = page.getByRole("figure", { name: "Formül molünü tanecik molüne çevir", exact: true });
  const compare = page.getByRole("figure", { name: "İki donma alçalmasını karşılaştır", exact: true });
  await expect(stem.getByRole("table").getByRole("row")).toHaveCount(3);
  await expect(stem).not.toContainText("0,20");
  await expect(hint).toHaveCount(0);
  await expect(compare).toHaveCount(0);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.getByRole("table")).toBeVisible();
  await expect(hint).not.toContainText("0,20");
  await expect(compare).toHaveCount(0);
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (const [step, name] of [[2, /^Şeker için/], [3, /^NaCl için/], [4, /oranı iki/]] as const) {
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(step);
    await next.press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(step + 1);
    const operation = page.getByRole("math", { name });
    await expect(operation).toBeVisible();
    expect(await operation.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(1);
  }
  await expect(compare.getByRole("math")).toHaveAccessibleName(/oranı iki/);
  await expect(compare.getByRole("math")).toContainText("= 2");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  await compare.screenshot({ path: info.outputPath("donma-orani.png") });
  const saved = await storage(page);
  expect(saved.sessions).toEqual(before.sessions);
  expect(saved.reviews).toEqual(before.reviews);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(saved.draft);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
