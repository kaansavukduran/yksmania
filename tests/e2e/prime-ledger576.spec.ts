import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const powers = "tyt-mat-uslu-sayilar-kaynak-039";
const primes = "tyt-mat-asal-kaynak-032";
const multiples = "tyt-mat-ebob-ekok-kaynak-034";
const factorial = "tyt-mat-faktoriyel-kaynak-033";
const quotientTitle = "Kesirde kalan asal üsleri ayrı ayrı takip et";
const lcmTitle = "EKOK için önce ortak faktöriyeli dışarı al";
const booklet = {
  2021: "https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=26",
  2022: "https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=26",
} as const;

const placements = [
  [powers,2021,1],[powers,2022,1],[primes,2021,2],[primes,2022,4],
  ["tyt-mat-dogrusal-denklemler-kaynak-036",2021,3],[multiples,2021,4],
  ["ardisik-sayilar",2022,2],[factorial,2022,3],[multiples,2022,3],
] as const;

test("reads the exact older AYT page from all linked shared lessons", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page,true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [lesson, year, question] of placements) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const panel = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
    await expect(panel).toBeVisible();
    const more = panel.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    const item = panel.locator(".osym-pattern").filter({ hasText: `${year} AYT · Matematik · ${question}. soru` });
    await expect(item.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href",booklet[year]);
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("checks prime exponents and shared factorials in the real offline lesson and sheet", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page,true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [[`./#/lesson?id=${powers}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${powers}`, ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${quotientTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("Sonuç 10, bir tam sayı.");
    await figure.getByRole("slider", { name: /Paydadaki 12/ }).press("ArrowRight");
    await expect(figure).toContainText("Sonuç 5/6, paydada asal çarpan kaldı.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  for (const lesson of [factorial,multiples]) {
    for (const [route, section] of [[`./#/lesson?id=${lesson}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"]]) {
      await page.goto(route);
      const scope = `${section} figure[data-section-figure="${lcmTitle}"]`;
      const figure = page.locator(scope);
      await expect(figure).toContainText("A = 840 ve B = 4.320.");
      await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure).toContainText("Ortak çarpan 5! = 120.");
      await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure).toContainText("En küçük ortak kat 30.240.");
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
