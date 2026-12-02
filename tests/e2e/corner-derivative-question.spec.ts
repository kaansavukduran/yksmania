import { expect, test } from "@playwright/test";
import { prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("mutlak değer sorusunun kök, ipucu ve ilgili çözüm çizimleri zamanında açılır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=turev-teget");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const options = page.locator(".answer-options .answer");
  const check = page.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  for (const option of [1, 2, 0]) {
    await options.nth(option).click();
    await check.click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const stem = page.getByRole("figure", { name: "Mutlak değerin verilen grafiği", exact: true });
  const hint = page.getByRole("figure", { name: "Köşeye iki taraftan yaklaş", exact: true });
  const steps = ["İki eğimi karşılaştır", "Ortak noktayı oku", "Süreklilik ile türevi ayır"];
  await expect(stem.locator("svg text")).toHaveText(["x", "y", "0"]);
  await expect(hint).toHaveCount(0);
  await expect(page.getByRole("figure", { name: steps[2], exact: true })).toHaveCount(0);
  const before = await storage(page);
  expect(before.draft?.helpLevel ?? 0).toBe(0);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint).toBeVisible();
  await expect(hint.getByRole("img")).toHaveAccessibleDescription(/eğimini işaretleriyle karşılaştır/);
  await expect(hint.getByRole("img")).not.toHaveAccessibleDescription(/türev yoktur/i);
  expect((await storage(page)).draft?.helpLevel).toBe(1);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (const title of steps) {
    await expect(next).toBeEnabled();
    await next.press("Enter");
    await expect(page.getByRole("figure", { name: title, exact: true })).toBeVisible();
  }
  const conclusion = page.getByRole("figure", { name: steps[2], exact: true });
  const comparison = conclusion.getByRole("math");
  await expect(comparison).toHaveAccessibleName(/Eğimler eksi bir ve artı bir/);
  await expect(comparison).toContainText("0 = 0");
  await expect(comparison).toContainText("−1 ≠ +1");
  expect((await page.evaluate(svgLayoutAudit, { scope: ".source-question-figure" })).issues).toEqual([]);
  await stem.screenshot({ path: info.outputPath("mutlak-deger-koku-320.png") });
  await conclusion.screenshot({ path: info.outputPath("mutlak-deger-cozumu-320.png") });
  const saved = await storage(page);
  expect(saved.draft?.helpLevel).toBe(5);
  expect(saved.sessions).toEqual(before.sessions);
  expect(saved.reviews).toEqual(before.reviews);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(saved.draft);
  await options.nth(1).click();
  await check.click();
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1))
    .toMatchObject({ questionId: "dt-4", selected: 1, assisted: true, correct: true });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
