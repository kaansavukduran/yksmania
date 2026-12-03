import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads both AYT cone sources and varies the same lesson and sheet diagrams offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-geo-silindir-koni-kure-040";
  await page.goto(`./#/lesson?id=${lesson}`);
  const sources = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
  for (const [year, url] of [
    [2021, "https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=36"],
    [2022, "https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=37"],
  ] as const) {
    const item = sources.locator(".osym-pattern").filter({ hasText: `${year} AYT · Matematik · 40. soru` });
    await expect(item.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", url);
  }

  for (const [route, section] of [
    [`./#/lesson?id=${lesson}`, ".guide-section"],
    [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"],
  ] as const) {
    await page.goto(route);
    const coneScope = `${section} figure[data-section-figure="Koni yüksekliğini eş hacim ve benzerlikle bul"]`;
    const rodScope = `${section} figure[data-section-figure="Silindir parçası koniye dönüşürken hacim azalır"]`;
    const cone = page.locator(coneScope);
    const rod = page.locator(rodScope);
    await expect(cone).toContainText("Tepesinin zemine uzaklığı ≈ 72 cm.");
    await cone.getByRole("slider", { name: /Üst koninin taban yüksekliği/ }).press("End");
    await expect(cone).toContainText("Tepesinin zemine uzaklığı ≈ 34,9 cm.");
    await expect(rod).toContainText("Hacim kaybı ≈ %8.");
    await rod.getByRole("button", { name: "Uç 3 cm", exact: true }).press("Enter");
    await expect(rod).toContainText("Hacim kaybı ≈ %12,5.");
    for (const scope of [coneScope, rodScope]) {
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
