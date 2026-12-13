import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { forceDialTitle } from "../../src/learning/forceDial";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("changes a force's direction independently of the scale, including zero, in the offline lesson", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=fizik-bilimine-giris");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: forceDialTitle, exact: true }).press("Enter");
  const dial = page.locator('.force-dial[data-mode="explore"]');
  const image = dial.getByRole("img");
  const power = dial.getByRole("slider", { name: "Kuvvet büyüklüğü" });
  const key = (name: string) => dial.getByRole("button", { name, exact: true });
  const press = (name: string) => key(name).press("Enter");
  const check = async (n: number, dx: number, dy: number, direction: string) => {
    await expect(power).toHaveValue(String(n));
    await expect(image).toHaveAccessibleName(new RegExp(direction));
    const result = await image.evaluate(svg => {
      const toScreen = (node: SVGPolygonElement) => node.points.getItem(0).matrixTransform(node.getScreenCTM()!);
      const arrow = svg.querySelector<SVGPolygonElement>('[data-arrow="current"] polygon');
      const scale = svg.querySelector<SVGPolygonElement>("[data-scale]")!;
      const bounds = svg.getBoundingClientRect();
      const projection = 360 / bounds.width;
      return {
        point: arrow ? [(toScreen(arrow).x - bounds.x) * projection, (toScreen(arrow).y - bounds.y) * projection] : null,
        gauge: (toScreen(scale).x - bounds.x) * projection + 8,
      };
    });
    expect(result.gauge).toBeCloseTo(52 + 28 * n, 1);
    if (n) {
      expect(result.point![0]).toBeCloseTo(180 + 12 * dx, 1);
      expect(result.point![1]).toBeCloseTo(135 - 12 * dy, 1);
    } else expect(result.point).toBeNull();
    expect(await dial.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  };
  await check(5, 5, 0, "5 N · doğu yönü");
  await press("Oku sabitle");
  await expect(key("Oku sabitle")).toHaveAttribute("aria-pressed", "true");
  await press("45° sola");
  await check(5, 5 / Math.SQRT2, 5 / Math.SQRT2, "kuzeydoğu yönü");
  await press("45° sola");
  await check(5, 0, 5, "kuzey yönü");
  await expect(dial).toContainText("doğrultusu birbirine dik");
  await press("45° sola");
  await press("45° sola");
  await check(5, -5, 0, "batı yönü");
  await expect(dial).toContainText("Doğrultu aynı, yönler zıt.");
  await expect(dial).toContainText("−5 N");
  await press("Ters çevir");
  await power.press("End");
  await check(8, 8, 0, "8 N · doğu yönü");
  await expect(dial).toContainText("Yön aynı, büyüklük değişti.");
  await power.press("Home");
  await check(0, 0, 0, "Sıfır kuvvetin");
  await expect(key("Ters çevir")).toBeDisabled();
  await expect(image.locator('[data-arrow="held"]')).toHaveCount(1);
  await press("Başa dön");
  await expect(key("Oku sabitle")).toHaveAttribute("aria-pressed", "false");
  await check(5, 5, 0, "5 N · doğu yönü");
  await page.goto("./#/cheatsheets?topic=detail-114");
  const sheet = page.locator('.cheat-section .force-dial[data-mode="paper"]');
  await expect(sheet.getByRole("img")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(2);
  await expect(sheet).toContainText("+5 N");
  await expect(sheet).toContainText("−5 N");
  await expect(sheet.locator("input, button")).toHaveCount(0);
  expect(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
