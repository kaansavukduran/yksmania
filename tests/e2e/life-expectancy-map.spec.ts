import { expect, test } from "@playwright/test";
import { lifeExpectancyExampleTitle, lifeExpectancyMapTitle } from "../../src/learning/lifeExpectancyMap";
import { captureStudyDiagram, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("ülkeleri renk ve sayısal aralıkla dar ekranda çevrimdışı karşılaştırır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await openCourse(page, {
    lesson: "dunya-nufus-dagilisi",
    search: "nüfusun dağılışı",
    title: "Dünya’da nüfusun dağılışı: haritadan nedene",
  });
  const archive = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const more = archive.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  const record = archive.getByRole("listitem").filter({ hasText: /2019 TYT · Sosyal Bilimler · 9[.] soru/ });
  await expect(record.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=19"]')).toBeVisible();
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: lifeExpectancyMapTitle, exact: true }).press("Enter");
  const selector = `[data-section-figure="${lifeExpectancyMapTitle}"]`;
  const model = page.locator(selector).first();
  await expect(model.getByRole("img")).toHaveAccessibleName(/İran ve Umman 75–79/);
  await expect(model).toContainText("65–69 yıl · Irak");
  const next = model.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(model).toContainText("70–74 yıl · Mısır, Suriye, Suudi Arabistan");
  await next.press("Enter");
  await expect(model).toContainText("75–79 yıl · İran, Umman");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("yaşam-süresi.png"));
  await page.goto("./#/cheatsheets?topic=detail-65");
  const example = page.locator(".worked-example").filter({ hasText: lifeExpectancyExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img").first()).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
