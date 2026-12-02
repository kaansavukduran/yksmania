import { expect, test } from "@playwright/test";
import { prepare, storage } from "./helpers/revisedCourse";

test("enerji grafiğini soruda, üç farkı kalıcı çözüm adımlarında gösterir", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=ayt-tepkime-hizi");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  for (let previous = 0; previous < 9; previous++) {
    await page.locator(".answer-options .answer").first().click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const before = await storage(page);
  const figure = (title: string) => page.getByRole("figure", { name: title, exact: true });
  const stem = figure("Alternatif yolun enerji düzeyleri");
  const hint = figure("Üç ölçüm için iki düzey seç");
  const answer = figure("Entalpi için tepeyi kullanma");
  await expect(stem.getByRole("img")).toHaveAccessibleDescription(/20’de başlar, 50’de tepe/);
  await expect(stem.locator("svg text")).toHaveText(["E (kJ/mol)", "50", "20", "−10", "Tepkime yolu"]);
  await stem.getByRole("img").screenshot({ path: info.outputPath("enerji-grafigi.png") });
  expect(await stem.locator("svg").evaluate((element) => {
    const svg = element as SVGSVGElement;
    const { width, height } = svg.viewBox.baseVal;
    return [...svg.querySelectorAll("text")].every((label) => {
      const box = label.getBBox();
      return box.x >= 2 && box.y >= 2 && box.x + box.width <= width - 2 && box.y + box.height <= height - 2;
    });
  })).toBe(true);
  await expect(hint).toHaveCount(0);
  await expect(answer).toHaveCount(0);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.getByRole("table")).toContainText("Tepe − ürün");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (const step of [2, 3, 4]) {
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(step);
    await next.press("Enter");
  }
  await expect(answer.getByRole("table")).toContainText("−30 kJ/mol");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  const after = await storage(page);
  expect(after.sessions).toEqual(before.sessions);
  expect(after.reviews).toEqual(before.reviews);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(after.draft);
});
