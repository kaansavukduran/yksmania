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
  const historical = map.locator(".osym-unlinked");
  const summary = historical.locator("summary");
  await expect(summary).toHaveText("Derse bağlanmamış 3 soru kaydı");
  await expect(historical.getByRole("listitem")).toHaveCount(0);
  await summary.press("Enter");
  const records = historical.getByRole("listitem");
  await expect(records).toHaveCount(3);
  const expected = [[37, 35, "Tarihsel yöntem."], [38, 35, "Tarihsel yöntem."], [40, 36, "Tarihsel konu."]] as const;
  for (const [index, [question, physicalPage, note]] of expected.entries()) {
    const row = records.nth(index);
    await expect(row).toContainText(`2018 AYT · ${question}. soru`);
    await expect(row).toContainText(note);
    await expect(row.getByRole("link", { name: `ÖSYM · sayfa ${physicalPage}`, exact: true }))
      .toHaveAttribute("href", `${booklet}#page=${physicalPage}`);
  }
  await records.first().screenshot({ path: info.outputPath("tarihsel-soru-320.png") });
  await summary.press("Space");
  await expect(historical.getByRole("listitem")).toHaveCount(0);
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
