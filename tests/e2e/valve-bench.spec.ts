import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { tankRatesTitle, wallRatesTitle } from "../../src/learning/valveBench";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("compares painting rates and toggles all three valves offline, with no learning credit", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  for (const [id, topic, title] of [
    ["isci-problemleri", "detail-217", wallRatesTitle],
    ["havuz-problemleri", "detail-218", tankRatesTitle],
  ]) {
    await page.goto("./#/lesson?id=" + id);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name: title, exact: true }).press("Enter");
    const active = page.locator('.valve-bench[data-mode="explore"]');
    const image = active.getByRole("img");
    const time = active.getByRole("slider", { name: "Geçen süre" });
    const press = (name: string) => active.getByRole("button", { name, exact: true }).press("Enter");
    await expect(image).toBeVisible();
    if (id === "isci-problemleri") {
      const wall = async (areas: number[]) => {
        const widths = await image.evaluate(svg => [...svg.querySelectorAll("[data-area]")].map(el =>
          el.getBoundingClientRect().width * 360 / svg.getBoundingClientRect().width));
        expect(widths).toHaveLength(2);
        areas.forEach((v, i) => expect(widths[i]).toBeCloseTo(8 * v, 1));
      };
      await wall([3, 0]);
      await press("B · 2 m²/sa");
      await wall([3, 2]);
      await press("İşin bitişi");
      await wall([21.6, 14.4]);
      await expect(time).toHaveAttribute("aria-valuetext", "7 sa 12 dk");
      await press("A · 3 m²/sa");
      await wall([0, 14.4]);
      await expect(active).toContainText("Bitiş 18 sa 0 dk.");
      await press("B · 2 m²/sa");
      await wall([0, 0]);
      await expect(active.getByRole("button", { name: "İşin bitişi" })).toBeDisabled();
    } else {
      const level = async (volume: number) => {
        await expect(image).toHaveAccessibleName(new RegExp("depoda " + volume + " L su var"));
        const height = await image.evaluate(svg => svg.querySelector("[data-water]")!.getBoundingClientRect().height * 360 / svg.getBoundingClientRect().width);
        expect(height).toBeCloseTo(volume, 1);
      };
      await level(60);
      await press("B · 4 L/dk giriş");
      await level(100);
      await press("Dolma anı");
      await level(120);
      await expect(time).toHaveValue("15");
      await time.press("ArrowRight");
      await expect(active).toContainText("4 L taştı.");
      await press("B · 4 L/dk giriş");
      await level(60);
      await expect(active).toContainText("Giren su kadar su çıkıyor.");
      await expect(active.getByRole("button", { name: "Seviye sabit" })).toBeDisabled();
      await press("A · 6 L/dk giriş");
      await level(0);
      await press("B · 4 L/dk giriş");
      await level(28);
      await press("Boşalma anı");
      await expect(time).toHaveValue("30");
      await level(0);
      await time.press("End");
      await expect(active).toContainText("Çıkıştan 204 L aktı.");
      await press("C · 6 L/dk çıkış");
      await level(120);
      await press("Başa dön");
      await level(60);
      await press("B · 4 L/dk giriş");
      await level(100);
    }
    expect(await active.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    await page.goto("./#/cheatsheets?topic=" + topic);
    const sheet = page.locator('.cheat-section .valve-bench[data-mode="paper"]');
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
