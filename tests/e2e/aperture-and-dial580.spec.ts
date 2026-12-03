import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares openings and clock chords from the lesson and Kopya Kağıdı without progress writes", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const sources = [
    ["tyt-geo-cokgenler-032", 2021, "https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=35"],
    ["tyt-geo-cember-aci-040", 2022, "https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=35"],
  ] as const;
  for (const [lesson, year, url] of sources) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const panel = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
    await expect(panel).toBeVisible();
    const more = panel.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    const item = panel.locator(".osym-pattern").filter({ hasText: `${year} AYT · Matematik · 36. soru` });
    await expect(item.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", url);
  }

  for (const [suffix, selector] of [["lesson?id=", ".guide-section"], ["cheatsheets?topic=topic-", ".cheat-section"]] as const) {
    await page.goto(`./#/${suffix}${sources[0][0]}`);
    const openingsScope = `${selector} figure[data-section-figure="Açıklıktan geçen daireyi iç teğetle karşılaştır"]`;
    const openings = page.locator(openingsScope);
    await expect(openings).toContainText("Top dokunmadan geçer.");
    await openings.getByRole("slider", { name: /Topun çapı/ }).press("ArrowRight");
    await expect(openings).toContainText("Top kenara temas eder.");
    await openings.getByRole("slider", { name: /Topun çapı/ }).press("ArrowLeft");
    await openings.getByRole("button", { name: "Eşkenar üçgen", exact: true }).press("Enter");
    await expect(openings).toContainText("Top dokunmadan geçer.");
    await openings.getByRole("button", { name: "Eşkenar dörtgen", exact: true }).press("Enter");
    await expect(openings).toContainText("Top bu açıklıktan geçemez.");
    expect(await page.evaluate(svgLayoutAudit, { scope: openingsScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    await page.goto(`./#/${suffix}${sources[1][0]}`);
    const dialScope = `${selector} figure[data-section-figure="Saat kadranındaki paralel kirişlerden çapı bul"]`;
    const dial = page.locator(dialScope);
    await expect(dial).toContainText("Kadran çapı ≈ 6 cm.");
    await dial.getByRole("button", { name: "3 aralık", exact: true }).press("Enter");
    await expect(dial).toContainText("Küçük yayın açısı 90°.");
    await expect(dial).toContainText("Her kordon ≈ 12,88 cm.");
    expect(await page.evaluate(svgLayoutAudit, { scope: dialScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
