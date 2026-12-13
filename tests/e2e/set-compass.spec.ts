import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { setCompassTitle } from "../../src/learning/setCompass";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("places fractions and roots on the same axis, handles undefined points and reads the sheet offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=temel-kavramlar");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: setCompassTitle, exact: true }).press("Enter");

  const lesson = page.locator(".set-compass");
  const summary = lesson.locator(".set-compass-result");
  const axis = lesson.getByRole("img");
  const point = axis.locator("[data-point]");
  const press = (group: string, name: string) => lesson.getByRole("group", { name: group, exact: true })
    .getByRole("button", { name, exact: true }).press("Enter");
  const position = async (value: number) => {
    await expect(point).toHaveCount(1);
    expect(Number(await point.getAttribute("cx"))).toBeCloseTo(180 + value * 40);
    expect(Number(await point.getAttribute("cy"))).toBe(126);
  };
  const pay = lesson.getByRole("slider", { name: "Pay", exact: true });
  await position(1.5);
  await pay.press("Home");
  await position(-4);
  await expect(summary).toContainText("ℤ Tam, ℚ Rasyonel, ℝ Gerçek");
  await pay.press("ArrowRight");
  await position(-3.5);
  await expect(summary).not.toContainText("ℤ");
  const exact = lesson.getByRole("spinbutton", { name: "Pay, sayıyla" });
  await exact.fill("0");
  await position(0);
  await expect(summary).toContainText("ℕ Doğal, ℤ Tam, ℚ Rasyonel, ℝ Gerçek");
  await press("Payda", "0");
  await expect(point).toHaveCount(0);
  await expect(lesson).toContainText("tek bir sonuç");
  await exact.fill("1");
  await expect(point).toHaveCount(0);
  await expect(summary).toContainText("1/0");
  await press("Payda", "3");
  await position(1 / 3);
  await expect(lesson).toContainText("0,(3)");

  await press("Doğruya ne yerleştireceksin?", "Karekök");
  const compass = lesson.getByRole("slider", { name: "Pergeli doğruya indir" });
  for (const n of [2, 3, 5]) {
    await press("Karekök", "√" + n);
    await expect(point).toHaveCount(0);
    await expect(summary).toContainText("ℚ′ İrrasyonel, ℝ Gerçek");
    await compass.fill("50");
    const tip = axis.locator("[data-tip]");
    const x = (Number(await tip.getAttribute("cx")) - 180) / 40;
    const y = (126 - Number(await tip.getAttribute("cy"))) / 40;
    expect(x*x + y*y).toBeCloseTo(n, 9);
    expect(y).toBeGreaterThan(0);
    await compass.press("End");
    await position(Math.sqrt(n));
    await expect(lesson).toContainText("yuvarlanmıştır");
    expect(await axis.evaluate(svg => {
      const frame = svg.getBoundingClientRect();
      return [...svg.querySelectorAll("text")].every(t => {
        const b = t.getBoundingClientRect();
        return b.left >= frame.left - 1 && b.top >= frame.top - 1 && b.right <= frame.right + 1 && b.bottom <= frame.bottom + 1;
      });
    })).toBe(true);
  }
  await press("Karekök", "√9");
  await expect(compass).toHaveCount(0);
  await position(3);
  await expect(summary).toContainText("ℕ Doğal");
  await press("Karekök", "√(−4)");
  await expect(point).toHaveCount(0);
  await expect(lesson).toContainText("−√4 = −2");
  const transfer = lesson.getByRole("group", { name: /1,41 ile/ });
  await transfer.getByRole("button", { name: "Aynı nokta" }).press("Enter");
  await expect(transfer.getByRole("status")).toContainText("yuvarlanmış");
  await transfer.getByRole("button", { name: "√2" }).press("Enter");
  await expect(transfer.getByRole("status")).toContainText("1,41² = 1,9881 < 2");
  expect(await lesson.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);

  await page.goto("./#/cheatsheets?topic=detail-194");
  const sheet = page.locator(".cheat-section .set-compass");
  await expect(sheet.getByRole("img")).toHaveCount(8);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(8);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  await expect(sheet.locator("[data-point]")).toHaveCount(6);
  await expect(sheet).toContainText("√9 = 3");
  expect(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
