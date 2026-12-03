import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const arch = "Yarım çemberde iç dikdörtgenin köşegenini ölç";
const area = "Eş merkezli dilimlerde yarıçapın karesini kullan";
const wire = "Aynı yay uzunluğunda yükseklik değişir";
const booklet = "https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf";
const trigLesson = "tyt-geo-trigonometrik-oranlar-040";
const discLesson = "tyt-geo-daire-040";

test("measures circle diagrams offline and preserves the official AYT page links", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [lesson, questions] of [[trigLesson, [[31,34]]], [discLesson, [[33,34],[34,35]]]] as const) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const panel = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
    await expect(panel).toBeVisible();
    const more = panel.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    for (const [question, physical] of questions) {
      await expect(panel.locator(".osym-pattern").filter({ hasText: `2024 AYT · Matematik · ${question}. soru` }).getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", `${booklet}#page=${physical}`);
    }
  }
  for (const [route, section] of [[`./#/lesson?id=${trigLesson}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${trigLesson}`, ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${arch}"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("Tam köşegen ≈ 6 m.");
    await figure.getByRole("slider", { name: /OM ile yatay/ }).press("End");
    await expect(figure).toContainText("Açı 65°");
    await expect(figure).toContainText("Tam köşegen ≈ 3,31 m.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  for (const [route, section] of [[`./#/lesson?id=${discLesson}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${discLesson}`, ".cheat-section"]]) {
    await page.goto(route);
    const areaScope = `${section} figure[data-section-figure="${area}"]`;
    const slices = page.locator(areaScope);
    await expect(slices).toContainText("Dış alan 86,4π cm². İç alan 32,4π cm².");
    await slices.getByRole("slider", { name: /İç dairenin yarıçapı/ }).press("End");
    await expect(slices).toContainText("Dış alan ÷ iç alan ≈ 1,5.");
    const wireScope = `${section} figure[data-section-figure="${wire}"]`;
    const arc = page.locator(wireScope);
    await expect(arc).toContainText("Yükseklik farkı ≈ 4,97 cm.");
    await arc.getByRole("slider", { name: /İlk yayın merkez açısı/ }).press("Home");
    await expect(arc).toContainText("İlk yay yarıçapı 36 cm.");
    for (const scope of [areaScope, wireScope]) {
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
