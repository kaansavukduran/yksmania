import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { rollbackTitle, saleFloorTitle, yieldBaseTitle } from "../../src/learning/priceRibbon";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("reads changing price bases, discount limits and reinvestment offline without changing credit", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  for (const [id, topic, title, ceiling] of [
    ["yuzde-problemleri", "detail-213", rollbackTitle, 400],
    ["kar-zarar-problemleri", "detail-214", saleFloorTitle, 600],
    ["faiz-problemleri", "detail-215", yieldBaseTitle, 7200],
  ] as const) {
    await page.goto("./#/lesson?id=" + id);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name: title, exact: true }).press("Enter");
    const lesson = page.locator('.price-ribbon[data-mode="explore"]');
    const slider = lesson.getByRole("slider");
    const image = lesson.getByRole("img");
    const press = (name: string) => lesson.getByRole("button", { name, exact: true }).press("Enter");
    const check = async (prices: number[], target: number) => {
      await expect(image).toBeVisible();
      const { widths, lines } = await image.evaluate(svg => {
        const frame = svg.getBoundingClientRect();
        const scale = 360 / frame.width;
        return {
          widths: [...svg.querySelectorAll("[data-amount]")].map(bar => bar.getBoundingClientRect().width * scale),
          lines: [...svg.querySelectorAll("[data-threshold]")].map(line => (line.getBoundingClientRect().left - frame.left) * scale - 30),
        };
      });
      expect(widths).toHaveLength(3);
      expect(lines).toHaveLength(3);
      prices.forEach((value, i) => {
        expect(widths[i]).toBeCloseTo(300 * value / ceiling, 1);
        expect(lines[i]).toBeCloseTo(300 * target / ceiling, 1);
      });
      expect(await lesson.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    };
    if (id === "yuzde-problemleri") {
      await check([200, 160, 192], 200);
      await expect(lesson.locator(".ribbon-readout li").nth(1)).toContainText("160 TL × %20 = 32 TL");
      for (let i = 0; i < 5; i++) await slider.press("ArrowRight");
      await check([200, 160, 200], 200);
      await expect(lesson).toContainText("İlk fiyata geri döndün.");
      await press("%100");
      await check([200, 0, 0], 200);
      await expect(lesson).toContainText("Fiyat sıfırlandı.");
      await press("Başa dön");
      await check([200, 160, 192], 200);
    } else if (id === "kar-zarar-problemleri") {
      await check([300, 450, 360], 360);
      await expect(lesson).toContainText("Tam sınırdasın.");
      await press("1 puan artır");
      await check([300, 450, 355.5], 360);
      await expect(lesson).toContainText("Hedefin altındasın.");
      await press("%100");
      await check([300, 600, 474], 360);
      await slider.press("End");
      await check([300, 600, 0], 360);
      await expect(lesson).toContainText("%100 zarar ettin.");
    } else {
      await check([4000, 4400, 5060], 5000);
      await expect(lesson).toContainText("60 TL fazla kazanırsın.");
      await press("%20");
      await check([4000, 4800, 5520], 5400);
      await slider.press("Home");
      await check([4000, 4800, 4800], 4800);
      await expect(lesson).toContainText("İki yöntem de aynı tutarı verir.");
    }
    await page.goto("./#/cheatsheets?topic=" + topic);
    const sheet = page.locator('.cheat-section .price-ribbon[data-mode="paper"]');
    await expect(sheet.getByRole("img")).toHaveCount(2);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(sheet.getByRole("img")).toHaveCount(2);
    await expect(sheet.locator("input, button")).toHaveCount(0);
    expect(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  }
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
