import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes one carbon dioxide condition at a time in both offline study views", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=fotosentez-hiz-faktorleri", ".guide-section"],
    ["./#/cheatsheets?topic=detail-336", ".cheat-section"],
  ] as const) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="CO₂ artarken hızın yatay kaldığı aralığı bul"]`;
    const model = page.locator(scope);
    await expect(model.getByRole("img")).toHaveAccessibleName(/sonra sabit hızla ilerleyen yatay çizgi/);
    await expect(model).toContainText("Bağıl CO₂ 2, fotosentez hızı 4 göreli birim.");
    const slider = model.getByRole("slider", { name: /Bağıl CO₂ düzeyi/ });
    await slider.press("Home");
    await expect(model).toContainText("Bağıl CO₂ 0, fotosentez hızı 0 göreli birim.");
    await slider.press("End");
    await expect(model).toContainText("Bağıl CO₂ 10, fotosentez hızı 12 göreli birim.");
    await slider.press("ArrowLeft");
    await expect(model).toContainText("Bağıl CO₂ 9, fotosentez hızı 12 göreli birim.");
    await expect(model).toContainText("Yatay aralık.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
