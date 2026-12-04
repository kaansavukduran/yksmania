import { expect, test } from "@playwright/test";
import { greenhousePhotoTitle } from "../../src/learning/greenhouseLight";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("observes real greenhouse lights and models light reaching the leaf offline", async ({ context, page }, info) => {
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
    const observation = page.locator(section).filter({
      has: page.getByRole("heading", { name: greenhousePhotoTitle, exact: true }),
    });
    const photo = observation.getByRole("img", { name: /karanlık bir sera.*saksılar.*ışık alan yapraklar/i });
    await expect(photo).toBeVisible();
    await expect.poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(960);
    await expect(observation.getByRole("link", { name: /Wilfredor/ })).toBeVisible();
    await expect(observation.getByRole("link", { name: "CC0 1.0", exact: true })).toBeVisible();
    const zoom = observation.getByRole("button", { name: /görseli büyüt/ });
    await zoom.press("Enter");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(zoom).toBeFocused();
    if (section === ".guide-section") await photo.screenshot({ path: info.outputPath("greenhouse-real-light.png") });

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
