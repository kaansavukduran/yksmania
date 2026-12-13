import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { exponentRailTitle } from "../../src/learning/exponentRail";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("compares holding the coefficient and holding the value across both offline readers", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  for (const [id, topic] of [["uslu-sayilar", "detail-206"], ["bilimsel-gosterim-katsayi", "detail-207"]]) {
    await page.goto("./#/lesson?id=" + id);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name: exponentRailTitle, exact: true }).press("Enter");
    const lesson = page.locator(".exponent-rail");
    const slider = lesson.getByRole("slider", { name: "10’un yeni üssü" });
    const press = (name: string) => lesson.getByRole("button", { name, exact: true }).press("Enter");
    const image = lesson.getByRole("img").first();
    const check = async (line: string, upper: number, lower: number) => {
      await expect(lesson.locator(".rail-equation").first()).toHaveText(line);
      const digits = image.locator("[data-column]");
      await expect(digits).toHaveText(["3", "2", "3", "2"]);
      const columns = [upper, upper + 1, lower, lower + 1];
      const expected = columns.map(i => 28 + 36 * i + (i < 4 ? 0 : 16));
      await expect.poll(() => image.evaluate(svg => {
        const frame = svg.getBoundingClientRect();
        return [...svg.querySelectorAll("[data-column] rect")].map(tile => {
          const box = tile.getBoundingClientRect();
          return Math.round((box.left + box.width / 2 - frame.left) * 360 / frame.width);
        });
      })).toEqual(expected);
      expect(await lesson.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    };
    await check("3,2 × 10⁻¹ = 0,32", 3, 4);
    await slider.press("ArrowRight");
    await press("Üssü artır");
    await check("3,2 × 10¹ = 32", 3, 2);
    await expect(lesson).toContainText("100 katı oldu");
    await press("Sayı");
    await check("0,032 × 10¹ = 0,32", 5, 4);
    await expect(image).toHaveAccessibleName("Katsayı 0,032, 10’un üssü 1, sayı 0,32.");
    await expect(image.locator(".rail-type").first()).toHaveCSS("transition-duration", "0s");
    await slider.press("End");
    await check("0,00032 × 10³ = 0,32", 7, 4);
    await slider.press("Home");
    await check("320 × 10⁻³ = 0,32", 1, 4);
    await press("Katsayı");
    await check("3,2 × 10⁻³ = 0,0032", 3, 6);
    await expect(lesson).toContainText("1/100 katı oldu");
    await press("Başlangıca dön");
    await check("3,2 × 10⁻¹ = 0,32", 3, 4);
    await press("0,064");
    await expect(lesson.getByRole("status")).toContainText("0,00064");
    await expect(lesson.getByRole("img")).toHaveCount(1);
    await press("640");
    await expect(lesson.locator(".rail-equation").last()).toHaveText("640 × 10⁻² = 6,4");

    await page.goto("./#/cheatsheets?topic=" + topic);
    const sheet = page.locator(".cheat-section .exponent-rail");
    await expect(sheet.getByRole("img")).toHaveCount(2);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(sheet.locator(".rail-equation")).toHaveText(["3,2 × 10¹ = 32", "0,032 × 10¹ = 0,32"]);
    await expect(sheet.locator("input, button")).toHaveCount(0);
    expect(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  }
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
