import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { factorTilesTitle, tileChoices } from "../../src/learning/factorTiles";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("builds rectangles in both readers offline without awarding credit", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  for (const [id, topic] of [["asal-sayilar", "detail-197"], ["bolme-bolunebilme", "detail-200"]]) {
    await page.goto("./#/lesson?id=" + id);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name: factorTilesTitle, exact: true }).press("Enter");
    const lesson = page.locator(".factor-tiles");
    const mosaic = lesson.getByRole("img").first();
    const select = (side: number) => lesson.getByRole("group", { name: "Kısa kenar kaç karo olsun?" })
      .getByRole("button", { name: side + " sıra", exact: true }).press("Enter");
    await expect(lesson).toContainText("13 = 2 × 6 + 1");
    await expect(lesson).toContainText("Henüz karar verme");
    await select(3);
    await expect(mosaic).toHaveAccessibleName(/13 karo, 3 sıra ve 4 tam sütun/);
    await expect(mosaic.locator('[data-tile="extra"]')).toHaveCount(1);
    await expect(mosaic.locator('[data-tile="empty"]')).toHaveCount(2);
    await expect(lesson).toContainText("13 asaldır");
    await expect(mosaic.locator(".factor-tile").first()).toHaveCSS("transition-duration", "0s");
    const count = lesson.getByRole("spinbutton", { name: "Karo sayısı, sayıyla" });
    await count.fill("1");
    await expect(lesson).toContainText("1 ne asal ne bileşik");
    await lesson.getByRole("slider", { name: "Karo sayısı" }).press("ArrowRight");
    await expect(lesson).toContainText("2 asaldır");
    await count.fill("16");
    for (const side of [3, 2, 4]) await select(side);
    await expect(mosaic.locator('[data-tile="full"]')).toHaveCount(16);
    await expect(mosaic.locator('[data-tile="empty"]')).toHaveCount(0);
    await expect(lesson).toContainText("Farklı pozitif bölenler (5) · 1, 2, 4, 8, 16");
    const practice = lesson.getByRole("group", { name: /25’in bileşik/ });
    for (const { height, reason } of tileChoices) {
      await practice.getByRole("button", { name: height + " sıra" }).press("Enter");
      await expect(lesson.locator('[role="status"]')).toHaveText(reason);
      await expect(lesson.getByRole("img").last()).toHaveAccessibleName(new RegExp("25 karo, " + height + " sıra"));
    }
    await count.fill("50");
    await select(7);
    await expect(lesson).toContainText("50 = 7 × 7 + 1");
    await expect(mosaic.locator('[data-tile="empty"]')).toHaveCount(6);
    expect(await lesson.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);

    await page.goto("./#/cheatsheets?topic=" + topic);
    const sheet = page.locator(".cheat-section .factor-tiles");
    await expect(sheet.getByRole("img")).toHaveCount(2);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(sheet.locator(".factor-equation")).toHaveText(["16 = 3 × 5 + 1", "16 = 4 × 4"]);
    await expect(sheet.locator("input, button")).toHaveCount(0);
    expect(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  }
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
