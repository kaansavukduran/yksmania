import { expect, test } from "@playwright/test";
import { flowDiagramExample, flowDiagramTitle } from "../../src/learning/flowDiagramTeaching";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Başvuru şeması eksik formu geri döndürür ve iki yolu çevrimdışı gösterir", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${flowDiagramTitle}"]`;

  await page.goto("./#/lesson?id=metin-tablo-gorsel-yorumlama");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: "Şema, ok ve süreç", exact: true }).click();
  const drawing = page.locator(selector).first();
  await expect(drawing.getByRole("img")).toHaveAccessibleName(/Eksik varsa ok Formu düzelt.*Alanlar tamamsa/);
  const next = drawing.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(drawing).toContainText("Alanları kontrol et → Formu düzelt → Formu doldur → Alanları kontrol et");
  await drawing.getByRole("img").screenshot({ path: info.outputPath("basvuru-semasi-320.png") });
  await next.press("Enter");
  await expect(drawing).toContainText("Alanları kontrol et → Başvuruyu gönder");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-282");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "İzlenen yol", exact: true }) });
  await expect(table.getByRole("row")).toHaveCount(3);
  const pair = table.getByRole("row").filter({ has: page.getByRole("cell", { name: "Alan eksik", exact: true }) });
  await expect(pair.getByRole("cell").nth(1)).toHaveAccessibleName("Alanları kontrol et → Formu düzelt → Formu doldur → Alanları kontrol et");
  const example = page.locator(".worked-example").filter({ hasText: flowDiagramExample.title });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
