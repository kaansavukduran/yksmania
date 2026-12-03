import { expect, test } from "@playwright/test";
import { polygonProductsTitle } from "../../src/learning/polygonProducts";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the 2020 polygon source and cancels the same factors offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 880 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  await page.goto("./#/lesson?id=temel-kavramlar");
  const panel = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
  await expect(panel).toBeVisible();
  const showAll = panel.getByRole("button", { name: /^Tümünü göster/ });
  if (await showAll.isVisible()) await showAll.press("Enter");
  const official = panel.locator(".osym-pattern").filter({ hasText: "2020 AYT · Matematik · 4. soru" });
  await expect(official.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=25");

  for (const [route, section] of [["./#/lesson?id=temel-kavramlar", ".guide-section"], ["./#/cheatsheets?topic=detail-194", ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${polygonProductsTitle}"]`;
    const model = page.locator(scope);
    await expect(model.getByRole("img")).toHaveAccessibleName(/Ortak altı çarpan/);
    const next = model.getByRole("button", { name: "İleri", exact: true });
    await expect(model).toContainText("Pay 8 · 9 · 10 · 11 · 12 · 13 · 14 · 15.");
    await next.press("Enter");
    await expect(model).toContainText("Kalan uçlar 8 ve 15.");
    await next.press("Enter");
    await expect(model).toContainText("8 × 15 = 120.");
    await model.getByRole("slider", { name: /Sekizgenin içindeki sayı/ }).press("Home");
    await expect(model).toContainText("2 × 9 = 18.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
