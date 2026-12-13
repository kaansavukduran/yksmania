import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { firstRowTitle, guestRowTitle, pairRowTitle, twinRowTitle } from "../../src/learning/puppetRow";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("seats distinct and identical puppets and verifies the remaining orders offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  for (const [id, title, slots] of [
    ["faktoriyel", firstRowTitle, 3],
    ["tyt-mat-faktoriyel-kaynak-033", guestRowTitle, 4],
    ["tyt-mat-permutasyon-kaynak-032", pairRowTitle, 2],
    ["tyt-mat-tekrarli-permutasyon-kaynak-033", twinRowTitle, 4],
  ] as const) {
    await page.goto("./#/lesson?id=" + id);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name: title, exact: true }).press("Enter");
    const stage = page.locator('.puppet-row[data-mode="explore"]');
    const img = stage.getByRole("img");
    const press = (name: string) => stage.getByRole("button", { name, exact: true }).press("Enter");
    const check = async (prefix: string, equation: string) => {
      await expect(stage).toContainText(equation);
      for (const choice of await stage.locator(".puppet-choices button").all()) {
        const visible = (await choice.innerText()).replace(/\s+/g, " ").trim();
        expect(visible).toMatch(/^[ABCD] [0-9]+ sıra$/);
        await expect(choice).toHaveAccessibleName(visible);
      }
      const row = Array.from({ length: slots }, (_, i) => prefix[i] || "");
      await expect(img.locator("[data-seat]")).toHaveText(row.map((letter, i) => letter + (i + 1)));
      await expect(img).toHaveAccessibleName(new RegExp("koltuklar " + row.map(s => s || "boş").join(", ")));
      if (title === guestRowTitle && !prefix) {
        await expect(stage.locator(".puppet-choices strong")).toHaveText(["B", "C", "D"]);
        await expect(stage.getByRole("button", { name: /^A\b/ })).toHaveCount(0);
      }
      expect(await stage.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    };
    if (title === firstRowTitle) {
      await check("", "3! = 6");
      await press("A 2 sıra");
      await press("B 1 sıra");
      await check("AB", "1! = 1");
      await press("Başlangıçla karşılaştır");
      await expect(img).toHaveCount(2);
      await expect(stage.locator(".puppet-baseline")).toContainText("6 farklı sıra");
      await press("Başlangıçla karşılaştır");
      await check("AB", "1! = 1");
      await press("C 1 sıra");
      await check("ABC", "0! = 1");
    } else if (title === guestRowTitle) {
      await check("", "3 × 3! = 18");
      await expect(stage.getByRole("button", { name: /^A ·/ })).toHaveCount(0);
      await press("B 6 sıra");
      await press("A 2 sıra");
      await check("BA", "2! = 2");
    } else if (title === pairRowTitle) {
      await check("", "4! ÷ 2! = 12");
      await press("A 3 sıra");
      await press("B 1 sıra");
      await check("AB", "2! ÷ 2! = 1");
      await expect(stage).toContainText("Ters sıra BA.");
      await press("Başa dön");
      await press("B 3 sıra");
      await press("A 1 sıra");
      await check("BA", "2! ÷ 2! = 1");
    } else {
      await check("", "6 + 3 + 3 = 12");
      await press("A 6 sıra");
      await check("A", "3! = 6");
      await press("A 2 sıra");
      await check("AA", "2! = 2");
      await press("Başa dön");
      await press("B 3 sıra");
      await check("B", "3! ÷ 2! = 3");
      await press("Son seçimi geri al");
      await check("", "4! ÷ 2! = 12");
    }
    const topic = id === "faktoriyel" ? "detail-198" : "topic-" + id;
    await page.goto("./#/cheatsheets?topic=" + topic);
    const sheet = page.locator('.cheat-section .puppet-row[data-mode="paper"]');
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
