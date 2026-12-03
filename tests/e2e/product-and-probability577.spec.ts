import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cartesian = "kartezyen-carpim";
const probability = "tyt-mat-olasilik-kaynak-036";
const combinations = "tyt-mat-kombinasyon-kaynak-034";
const binomial = "tyt-mat-binom-kaynak-035";
const placements = [
  ["mantik-onerme",2021,8,27], [cartesian,2021,11,28],
  [probability,2021,14,29], [combinations,2021,15,29], [binomial,2021,16,29],
  ["mantik-onerme",2022,8,27], [cartesian,2022,12,28],
  [binomial,2022,13,29], [combinations,2022,14,29], [probability,2022,15,29],
] as const;
const source = {
  2021: "https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf",
  2022: "https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf",
};

test("opens verified sets, logic and counting questions from the shared AYT panels", async ({ page, context }) => {
  await page.setViewportSize({ width:320,height:860 });
  await prepare(page,true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [lesson,year,question,physical] of placements) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const panel = page.getByRole("region",{ name:"AYT’de bu ortak konu nasıl soruldu?",exact:true });
    await expect(panel).toBeVisible();
    const more = panel.getByRole("button",{ name:/Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    const item = panel.locator(".osym-pattern").filter({ hasText:`${year} AYT · Matematik · ${question}. soru` });
    await expect(item.getByRole("link",{ name:/ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href",`${source[year]}#page=${physical}`);
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("uses the same point and probability grids in offline lessons and sheets", async ({ page, context }) => {
  await page.setViewportSize({ width:320,height:860 });
  await prepare(page,true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route,section] of [[`./#/lesson?id=${cartesian}`,".guide-section"],["./#/cheatsheets?topic=detail-223",".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="Birleşimden ortak sütunları ayır ve noktaları say"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("Nokta sayısı 18.");
    await figure.getByRole("button",{ name:"İleri",exact:true }).press("Enter");
    await expect(figure).toContainText("Nokta sayısı 9.");
    await figure.getByRole("button",{ name:"4 satır",exact:true }).press("Enter");
    await expect(figure).toContainText("Nokta sayısı 12.");
    expect(await page.evaluate(svgLayoutAudit,{ scope,figuresOnly:true,explore:true })).toMatchObject({ issues:[] });
  }
  for (const [route,section] of [[`./#/lesson?id=${probability}`,".guide-section"],[`./#/cheatsheets?topic=topic-${probability}`,".cheat-section"]]) {
    await page.goto(route);
    const pairScope = `${section} figure[data-section-figure="Koşul değişince örnek uzayın küçüldüğünü gör"]`;
    const pairs = page.locator(pairScope);
    await expect(pairs).toContainText("Bütün fiş çiftleri 28.");
    const nextPairs = pairs.getByRole("button",{ name:"İleri",exact:true });
    await nextPairs.press("Enter");
    await expect(pairs).toContainText("13 çift kaldı.");
    await nextPairs.press("Enter");
    await expect(pairs).toContainText("Olasılık 1/13.");
    const matchScope = `${section} figure[data-section-figure="Uygun kapakları eş olasılıklı tabloda say"]`;
    const matches = page.locator(matchScope);
    await expect(matches).toContainText("4 kapak × 7 farklı kap = 28 çift.");
    await matches.getByRole("button",{ name:"İleri",exact:true }).press("Enter");
    await expect(matches).toContainText("Olasılık 17/28.");
    for (const scope of [pairScope,matchScope]) {
      expect(await page.evaluate(svgLayoutAudit,{ scope,figuresOnly:true,explore:true })).toMatchObject({ issues:[] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
