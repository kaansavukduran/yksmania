import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const circle = "tyt-geo-cember-aci-040";
const disc = "tyt-geo-daire-040";
const sources = [
  [disc,2021,35,"https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=35"],
  [circle,2021,37,"https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=36"],
  [circle,2022,35,"https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=35"],
] as const;

test("follows the actual chord and tangencies through the offline lesson and sheet", async ({ page,context }) => {
  await page.setViewportSize({ width:320,height:860 });
  await prepare(page,true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [lesson,year,question,url] of sources) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const panel = page.getByRole("region",{ name:"AYT’de bu ortak konu nasıl soruldu?",exact:true });
    await expect(panel).toBeVisible();
    const more = panel.getByRole("button",{ name:/Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    const item = panel.locator(".osym-pattern").filter({ hasText:`${year} AYT · Matematik · ${question}. soru` });
    await expect(item.getByRole("link",{ name:/ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href",url);
  }
  for (const [route,section] of [[`./#/lesson?id=${circle}`,".guide-section"],[`./#/cheatsheets?topic=topic-${circle}`,".cheat-section"]]) {
    await page.goto(route);
    const chordScope = `${section} figure[data-section-figure="Görünen daire parçasının kirişini bul"]`;
    const chord = page.locator(chordScope);
    await expect(chord).toContainText("Çizginin üstünde 1 cm kalıyor.");
    await chord.getByRole("button",{ name:"İleri",exact:true }).press("Enter");
    await expect(chord).toContainText("Kiriş genişliği ≈ 6 cm.");
    await chord.getByRole("slider",{ name:/Görünen yükseklik/ }).press("End");
    await expect(chord).toContainText("Kiriş genişliği ≈ 10 cm.");
    const scaleScope = `${section} figure[data-section-figure="Aynı merkezlerde iki farklı teğetliği karşılaştır"]`;
    const scale = page.locator(scaleScope);
    await expect(scale).toContainText("Çemberler dıştan teğet.");
    const slider = scale.getByRole("slider",{ name:/Yarıçapların katsayısı/ });
    await slider.press("ArrowRight");
    await expect(scale).toContainText("Çemberler iki noktada kesişir.");
    await slider.press("ArrowRight");
    await expect(scale).toContainText("Çemberler içten teğet.");
    for (const scope of [chordScope,scaleScope]) {
      expect(await page.evaluate(svgLayoutAudit,{ scope,figuresOnly:true,explore:true })).toMatchObject({ issues:[] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
