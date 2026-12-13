import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { shareTrayTitle, wholeTrayTitle } from "../../src/learning/seedTrays";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

for (const [lesson, topic, title, wrong, right] of [
  ["sayi-problemleri", "detail-210", wholeTrayTitle, "12 fide", "18 fide"],
  ["kesir-problemleri", "detail-211", shareTrayTitle, "2", "4"],
] as const) {
  test(lesson + " compares six real counts, the missing amount and the worked sheet offline", async ({ page, context }) => {
    test.setTimeout(100_000);
    await page.setViewportSize({ width: 320, height: 900 });
    await prepare(page, true);
    const before = await storage(page);
    await context.setOffline(true);
    await page.goto("./#/lesson?id=" + lesson);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name: title, exact: true }).press("Enter");
    const figure = page.locator(".seed-trays");
    const use = (name: string) => figure.getByRole("button", { name, exact: true }).press("Enter");
    const status = figure.locator(".tray-reading").getByRole("status");
    const diagram = figure.getByRole("img");
    const total = figure.getByRole("slider", { name: "Başlangıçtaki fide sayısı" });
    const verify = async () => {
      expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
      const audit = await new AxeBuilder({ page }).include(".seed-trays").analyze();
      expect(audit.violations.filter(issue => ["serious", "critical"].includes(issue.impact ?? ""))).toEqual([]);
    };
    await expect(diagram.locator("[data-fide]")).toHaveCount(24);
    await expect(diagram.locator("[data-tray='sent'] [data-fide]")).toHaveCount(8);
    if (title === wholeTrayTitle) {
      await expect(status).toContainText("Kalan · 4 × 4 = 16 fide");
      await total.press("ArrowRight");
      await expect(diagram.locator("[data-tray='left'] [data-fide]")).toHaveCount(20);
      await expect(status).toContainText("İlk toplam 30 fideydi.");
      await total.press("End");
      await expect(status).toContainText("Kalan 20’den fazla.");
    } else {
      const sent = figure.getByRole("slider", { name: "Gönderilen kasa sayısı" });
      await expect(status).toContainText("4 fide eksik.");
      await sent.press("ArrowRight");
      await expect(status).toContainText("Sipariş tamam. Pay 3");
      await expect(diagram.locator("[data-tray='sent'] [data-fide]")).toHaveCount(12);
      await total.press("ArrowRight");
      await expect(status).toContainText("Tam kasalarla 12 fide gönderilemez.");
      await expect(diagram.locator("[data-tray='sent'] [data-fide]")).toHaveCount(15);
      await total.press("End");
      await sent.press("ArrowLeft");
      await expect(status).toContainText("36 × 2/6 = 12 fide");
      await expect(diagram).toHaveAccessibleName(/Giden 12 fide, kalan 24 fide/);
    }
    await use("İlk düzene dön");
    await expect(total).toHaveValue("24");
    const trial = figure.locator("fieldset").getByRole("status");
    await expect(trial).toBeEmpty();
    await use(wrong);
    await expect(trial).toContainText("Tekrar düşün.");
    await use(right);
    await expect(trial).toContainText("Doğru.");
    await verify();
    await page.goto("./#/cheatsheets?topic=" + topic);
    const count = title === wholeTrayTitle ? 1 : 2;
    await expect(diagram).toHaveCount(count);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(diagram).toHaveCount(count);
    await expect(figure.locator("button, input")).toHaveCount(0);
    await expect(status.first()).toContainText(count === 1 ? "İlk toplam 30 fideydi." : "Sipariş tamam. Pay 3");
    if (count === 2) await expect(status.last()).toContainText("Sipariş tamam. Pay 2");
    await verify();
    const after = await storage(page);
    expect(learning(after)).toEqual(learning(before));
    expect(xp(after)).toBe(xp(before));
  });
}
