import { expect, test } from "@playwright/test";
import { logarithmicRulersExampleTitle, logarithmicRulersTitle } from "../../src/learning/logarithmicRulers";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const booklet = "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf";

test("geçmiş geometri soruları telefon ekranında resmî sayfalarıyla açılır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/courses");
  await page.getByRole("button", { name: "AYT", exact: true }).click();
  const geometry = page.locator(".subject-panel").filter({ has: page.getByRole("heading", { name: /Geometri/ }) });
  await geometry.locator(".subject-header").click();
  await geometry.getByText("ÖSYM sıklık haritası", { exact: true }).press("Enter");
  const map = geometry.getByRole("region", { name: "ÖSYM sıklık haritası", exact: true });
  await expect(map).toBeVisible();
  await expect(map.locator(".osym-unlinked")).toHaveCount(0);

  for (const [topic, q, note] of [
    ["detail-405", 37, "Tarihsel yöntem. 2026 TTKB ile ortak yönü, çiftleri sayma ve olasılıktır."],
    ["detail-404", 38, "Tarihsel yöntem. 2026 TTKB fizikte vektörün eksen bileşenlerini işler."],
  ] as const) {
    await page.goto(`./#/topic?id=${topic}&mode=questions`);
    const panel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
    const more = panel.getByRole("button", { name: /^Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    const record = panel.getByRole("listitem").filter({ hasText: `2018 AYT · Matematik · ${q}. soru` });
    await expect(record).toContainText(note);
    await expect(record.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", `${booklet}#page=35`);
  }

  await page.goto("./#/lesson?id=tyt-geo-dik-prizmalar-032");
  const shared = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
  await expect(shared).toBeVisible();
  const showAll = shared.getByRole("button", { name: /^Tümünü göster/ });
  await expect(showAll).toHaveAttribute("aria-expanded", "false");
  await showAll.press("Enter");
  const projection = shared.getByRole("listitem").filter({ hasText: "2018 AYT · Matematik · 40. soru" });
  await expect(projection).toContainText("Tarihsel konu. Dik Prizmalar ile ortak beceri");
  await expect(projection.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ }))
    .toHaveAttribute("href", `${booklet}#page=36`);
  await projection.screenshot({ path: info.outputPath("tarihsel-soru-320.png") });
  await shared.getByRole("button", { name: "Daha az göster", exact: true }).press("Space");
  await expect(showAll).toHaveAttribute("aria-expanded", "false");
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test("logaritmik cetveller ders ve çözümlü Kopya Kağıdı örneğinde çevrimdışı hizalanır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=ayt-logaritma");
  const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const more = patterns.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  const record = patterns.getByRole("listitem").filter({ hasText: "2018 AYT · Matematik · 10. soru" });
  await expect(record.locator(`a[href="${booklet}#page=27"]`)).toBeVisible();
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: logarithmicRulersTitle, exact: true }).click();
  const selector = `[data-section-figure="${logarithmicRulersTitle}"]`;
  const rulers = page.locator(selector).first();
  await expect(rulers).toContainText("A (27 ↔ 18) · B (36 ↔ 24)");
  await rulers.getByRole("slider", { name: "Üst / alt oranı", exact: true }).press("End");
  await expect(rulers).toContainText("A (27 ↔ 13,5) · B (36 ↔ 18)");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await rulers.getByRole("img").screenshot({ path: info.outputPath("logaritmik-cetveller-320.png") });
  await page.goto("./#/cheatsheets?topic=detail-472");
  const example = page.locator(".worked-example").filter({ hasText: logarithmicRulersExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
