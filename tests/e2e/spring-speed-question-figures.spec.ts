import { expect, test } from "@playwright/test";
import { prepare, storage } from "./helpers/revisedCourse";

test("AYT yay sorusunda konum ekseni, ipucu ve sürat çizelgeleri ayrı açılır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=basit-harmonik-hareket");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  await page.locator(".answer-options .answer").getByText("−2", { exact: true }).click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  const before = await storage(page);
  const figure = (title: string) => page.getByRole("figure", { name: title, exact: true });
  const stem = figure("Yay salınımında verilen konumlar");
  const hint = figure("Genliği ve uzanımı ayır");
  const speed = figure("Karekökten sürate geç");
  await expect(stem.getByRole("img")).toHaveAccessibleDescription(/Cisim \+6 cm/);
  await expect(stem.locator("svg text")).toHaveText(["−10", "0", "+10", "+6 cm", "x (cm)"]);
  await stem.getByRole("img").screenshot({ path: info.outputPath("yay-konumu.png") });
  expect(await stem.locator("svg").evaluate((element) => {
    const svg = element as SVGSVGElement;
    const { width, height } = svg.viewBox.baseVal;
    return [...svg.querySelectorAll("text")].every((label) => {
      const box = label.getBBox();
      return box.x >= 2 && box.y >= 2 && box.x + box.width <= width - 2 && box.y + box.height <= height - 2;
    });
  })).toBe(true);
  await expect(hint).toHaveCount(0);
  await expect(speed).toHaveCount(0);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.getByRole("table")).toContainText("Dengeye göre +6 cm");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(speed).toHaveCount(0);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (const step of [2, 3]) {
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(step);
    await next.press("Enter");
  }
  await expect(speed.getByRole("table")).toContainText("32 cm/s");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(4);
  const after = await storage(page);
  expect(after.sessions).toEqual(before.sessions);
  expect(after.reviews).toEqual(before.reviews);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(after.draft);
});
