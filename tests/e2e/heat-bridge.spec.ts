import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { heatBridgeTitle } from "../../src/learning/heatBridge";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("Isı köprüsü çevrimdışıyken yön, yalıtım ve dengeyi ayırır", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=isi-ve-sicaklik");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: heatBridgeTitle, exact: true }).press("Enter");
  const lab = page.locator('.heat-bridge[data-mode="explore"]');
  const figure = lab.getByRole("img");
  const a = lab.getByRole("slider", { name: "A başlangıç sıcaklığı" });
  const b = lab.getByRole("slider", { name: "B başlangıç sıcaklığı" });
  const advance = lab.getByRole("button", { name: "Bir adım ilerle" });
  const gate = lab.getByRole("button", { name: "Yalıtkan bölme" });
  const check = async (ta: number, tb: number, direction: number, energy: number) => {
    const reading = "A " + ta + " °C, B " + tb + " °C";
    await expect(figure).toHaveAccessibleName(new RegExp(reading));
    await expect(lab.getByRole("status")).toContainText(reading);
    await expect(lab.getByRole("status")).toContainText("enerji " + energy + " J");
    const shape = await figure.evaluate(svg => {
      const arrow = svg.querySelector<SVGPolygonElement>("[data-heat-flow]");
      return {
        levels: Array.from(svg.querySelectorAll<SVGRectElement>("[data-level]"), r => r.y.baseVal.value),
        direction: arrow ? Math.sign(arrow.getScreenCTM()!.a) : 0,
      };
    });
    expect(shape).toEqual({ levels: [176 - 1.5 * ta, 176 - 1.5 * tb], direction });
    if (direction) await expect(advance).toBeEnabled();
    else await expect(advance).toBeDisabled();
    expect(await lab.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  };
  await check(70, 20, 1, 0);
  await advance.press("Enter");
  await advance.press("Enter");
  await gate.press("Space");
  await expect(gate).toHaveAttribute("aria-pressed", "true");
  await check(60, 30, 0, 50);
  await expect(figure.locator("[data-barrier]")).toHaveCount(1);
  await gate.press("Enter");
  await check(60, 30, 1, 50);
  for (let i = 0; i < 3; i++) await advance.press("Enter");
  await check(45, 45, 0, 125);
  await a.press("Home");
  await b.press("Home");
  await check(10, 10, 0, 0);
  await b.press("End");
  await check(10, 90, -1, 0);
  await expect(lab.getByRole("status")).toContainText("B’den A’ya");
  await advance.press("Enter");
  await check(18, 82, -1, 40);
  await lab.getByRole("button", { name: "Başa dön" }).press("Enter");
  await check(70, 20, 1, 0);

  await page.goto("./#/cheatsheets?topic=detail-119");
  const sheet = page.locator('.cheat-section .heat-bridge[data-mode="paper"]');
  await expect(sheet.getByRole("img")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(2);
  await expect(sheet).toContainText("A 60 °C, B 30 °C");
  await expect(sheet).toContainText("A 45 °C, B 45 °C");
  await expect(sheet.locator("input, button")).toHaveCount(0);
  expect(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
