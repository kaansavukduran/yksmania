import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { frameFamilyTitle, frameKiteTitle, frameSquareTitle } from "../../src/learning/jointedFrame";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("locks the four joints in three lesson contexts and opens worked pairs offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  for (const [id, title] of [
    ["tyt-geo-dortgen-hiyerarsi-032", frameFamilyTitle],
    ["tyt-geo-yamuk-deltoid-032", frameKiteTitle],
    ["tyt-geo-paralelkenar-ozel-dortgenler-032", frameSquareTitle],
  ]) {
    await page.goto("./#/lesson?id=" + id);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name: title, exact: true }).press("Enter");
    const frame = page.locator('.jointed-frame[data-mode="explore"]');
    const image = frame.getByRole("img");
    const slider = frame.getByRole("slider", { name: "A açısı" });
    const toggle = async (name: string, on: boolean) => {
      const key = frame.getByRole("button", { name, exact: true });
      await expect(key).toHaveAttribute("aria-pressed", String(!on));
      await key.press("Enter");
      await expect(key).toHaveAttribute("aria-pressed", String(on));
    };
    const check = async (area: number, label: string, arrows: number) => {
      await expect(image).toBeVisible();
      await expect(frame).toContainText(label);
      await expect(image.locator('[data-rail] + polyline, [data-rail] + polyline + polyline')).toHaveCount(arrows);
      const shown = await image.evaluate(svg => {
        const p = [...svg.querySelectorAll<SVGCircleElement>("[data-hinge]")].map(el => [el.cx.baseVal.value, el.cy.baseVal.value]);
        return Math.abs(p.reduce((sum, [x,y], i) => {
          const [u, v] = p[(i + 1) % 4];
          return sum + x * v - y * u;
        }, 0)) / (2 * 30 * 30);
      });
      expect(shown).toBeCloseTo(area, 4);
      expect(await frame.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    };
    await expect(frame.locator("[aria-pressed]")).toHaveCount(4);
    if (title === frameFamilyTitle) {
      await expect(slider).toBeDisabled();
      await check(18, "Tek dik açı yetmedi.", 0);
      await toggle("AB ∥ DC", true);
      await check(21, "Yalnız bir çift karşı kenar paralel.", 2);
      await toggle("AD ∥ BC", true);
      await check(24, "dikdörtgen", 6);
      await expect(frame).toContainText("Alan = 24 cm².");
      await toggle("AB ∥ DC", false);
      await check(21, "Yalnız bir çift karşı kenar paralel.", 4);
    } else if (title === frameKiteTitle) {
      await check(13.5 * Math.sqrt(3), "Köşegenler dik,", 0);
      await toggle("A = 90°", true);
      await check(27, "deltoid", 0);
      await toggle("AB ∥ DC", true);
      await check(31.5, "Köşegenler dik değil.", 2);
      await expect(frame).toContainText("Alan = 31,5 cm².");
    } else {
      await toggle("AD = AB", true);
      await check(18 * Math.sqrt(3), "Dört kenar eşit.", 6);
      await expect(frame).toContainText("Çevre = 24 cm · Alan ≈ 31,18 cm².");
      await toggle("A = 90°", true);
      await check(36, "Kare hem dikdörtgen hem eşkenar dörtgendir.", 6);
      await expect(slider).toHaveValue("90");
      await toggle("A = 90°", false);
      await expect(slider).toHaveValue("60");
      await slider.press("End");
      await check(18 * Math.sqrt(3), "A = 120°.", 6);
      await frame.getByRole("button", { name: "Başa dön" }).press("Enter");
      await check(12 * Math.sqrt(3), "komşu kenarlar da eşit değil.", 6);
    }
    await page.goto("./#/cheatsheets?topic=topic-" + id);
    const sheet = page.locator('.cheat-section .jointed-frame[data-mode="paper"]');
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
