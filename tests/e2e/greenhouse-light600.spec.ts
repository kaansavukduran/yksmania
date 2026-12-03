import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("adds light reaching the leaf in the lesson and cheat sheet offline", async ({ context, page }) => {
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
    const scope = `${section} figure[data-section-figure="Serada gün ışığını ve ek aydınlatmayı ayır"]`;
    const model = page.locator(scope);
    await expect(model.getByRole("img")).toHaveAccessibleName(/gelen gün ışığı oku örtüye/);
    await expect(model).toContainText("Geçen gün ışığı 8, ek ışık 0. Yaprağa ulaşan 8 göreli birim.");
    const next = model.getByRole("button", { name: "İleri", exact: true });
    await next.focus();
    await next.press("Enter");
    await expect(model).toContainText("2/3 · Yapısal gölge");
    await expect(model).toContainText("Geçen gün ışığı 4, ek ışık 0. Yaprağa ulaşan 4 göreli birim.");
    await next.press("Enter");
    await expect(model).toContainText("3/3 · Gölge ve ek ışık");
    await expect(model).toContainText("Geçen gün ışığı 4, ek ışık 2. Yaprağa ulaşan 6 göreli birim.");
    await model.getByRole("slider", { name: /Dışarıdaki gün ışığı/ }).press("Home");
    await expect(model).toContainText("Geçen gün ışığı 0, ek ışık 2. Yaprağa ulaşan 2 göreli birim.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
