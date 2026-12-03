import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const polygonTitle = "Şeklin tarif ettiği işlemi kenarlardan oku";
const operationsTitle = "Dört işlemde ortak rakam havuzunu takip et";
const carryTitle = "Aynı harfi her basamakta aynı rakamla değiştir";
const sources = [
  ["temel-kavramlar", 2023, 1, "g5A2H", 25],
  ["basit-esitsizlikler", 2023, 2, "g5A2H", 25],
  ["tyt-mat-uslu-sayilar-kaynak-039", 2023, 3, "g5A2H", 25],
  ["tyt-mat-asal-kaynak-032", 2023, 4, "g5A2H", 25],
  ["sayi-basamaklari", 2024, 1, "ts85k", 26],
  ["tyt-mat-dogrusal-denklemler-kaynak-036", 2024, 2, "ts85k", 26],
  ["koklu-sayilar", 2024, 2, "ts85k", 26],
  ["tyt-mat-faktoriyel-kaynak-033", 2024, 3, "ts85k", 26],
  ["tyt-mat-asal-kaynak-032", 2024, 4, "ts85k", 26],
  ["temel-kavramlar", 2025, 1, "st12", 26],
] as const;

test("opens all packet booklet addresses in the shared AYT panel of the real lesson", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [lesson, year, question, code, physical] of sources) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const region = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
    await expect(region).toBeVisible();
    const more = region.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    const filter = { hasText: `${year} AYT · Matematik · ${question}. soru` };
    const link = region.locator(".osym-pattern").filter(filter).getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ });
    await expect(link).toHaveAttribute("href", `https://dokuman.osym.gov.tr/pdfdokuman/${year}/YKS/TSK/yks_ayt_${year}_kitapcik_${code}.pdf#page=${physical}`);
    await expect(page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true }).locator(".osym-pattern").filter(filter)).toHaveCount(0);
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("reads custom operations, carries and shared digits offline in lessons and sheets", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=temel-kavramlar", ".guide-section"], ["./#/cheatsheets?topic=detail-194", ".cheat-section"]]) {
    await page.goto(route);
    const scope = (title: string) => `${section} figure[data-section-figure="${title}"]`;
    const polygon = page.locator(scope(polygonTitle));
    await expect(polygon).toContainText("İki şeklin değeri farklı.");
    await polygon.getByRole("slider", { name: /Üçgendeki x/ }).press("Home");
    await expect(polygon).toContainText("İki şeklin değeri eşit.");
    const board = page.locator(scope(operationsTitle));
    await expect(board).toContainText("1’den 8’e kadar her rakamı bir kez kullan.");
    const next = board.getByRole("button", { name: "İleri", exact: true });
    for (const text of ["2 × 7 = 14", "3 ÷ 1 = 3", "8 − 4 = 4", "5 + 6 = 11"]) {
      await next.press("Enter");
      await expect(board).toContainText(text);
    }
    for (const title of [polygonTitle, operationsTitle]) {
      expect(await page.evaluate(svgLayoutAudit, { scope: scope(title), figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  for (const [route, section] of [["./#/lesson?id=sayi-basamaklari", ".guide-section"], ["./#/cheatsheets?topic=detail-199", ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${carryTitle}"]`;
    const addition = page.locator(scope);
    await expect(addition).toContainText("3 + 6 + 3 = 12. 2 yaz, sola 1 aktar.");
    const next = addition.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(addition).toContainText("7 + 6 + 6 + 1 = 20. 0 yaz, sola 2 aktar.");
    await next.press("Enter");
    await expect(addition).toContainText("A = 3, B = 7, C = 6.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
