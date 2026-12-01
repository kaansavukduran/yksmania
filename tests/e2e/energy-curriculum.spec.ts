import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("Enerji dönüşümünün temel örneği ve ek pratik ayrımı ders ve dört Kopya Kağıdı’nda görünür", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [topic, title, extra, figureTitle] of [
    ["detail-334", "Fotosentezde açığa çıkan oksijenin kaynağını bul", "İki heksoz eşdeğerini ölçekle", "İki evre birbiriyle bağlantılıdır"],
    ["detail-335", "Fotosentezin iki evresini ürünlerinden tanı", "Bir net triozun bütçesi", "İki evre birbiriyle bağlantılıdır"],
    ["detail-338", "Glikozdan oksijene giden yolu bölmelerde izle", "Üç glikozun glikoliz defteri", "Hangi evre hangi bölmede?"],
    ["detail-340", "Ekmek kabarırken yoğurt neden ekşir?", "Brüt ile net ATP", "Ekmek ve yoğurtta ürünleri izle"],
  ]) {
    await page.goto(`./#/cheatsheets?topic=${topic}`);
    const example = page.locator(".worked-example").first();
    const heading = example.locator(":scope > summary");
    await expect(heading).toHaveText(title);
    await heading.press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    const drawing = example.locator(`[data-section-figure="${figureTitle}"]`);
    await expect(drawing.getByRole("img")).toBeVisible();
    if (topic === "detail-340") {
      await expect(drawing).toContainText("Karbondioksit kabarcıkları hamuru kabartır.");
      await drawing.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(drawing).toContainText("Laktik asit oluşur, ortamın asitliği artar.");
      await drawing.getByRole("img").screenshot({ path: info.outputPath("yogurt-urunleri-320.png") });
    }
    const supplemental = page.locator(".worked-example").filter({ has: page.getByText(extra, { exact: true }) });
    await supplemental.locator(":scope > summary").press("Enter");
    await expect(supplemental.getByText(/^Ek pratik\. 2026 TTKB/)).toBeVisible();
  }

  await page.goto("./#/lesson?id=ayt-fotosentez-tepkimeler");
  const supplement = page.locator(".worked-example").filter({ has: page.getByText("Bir net triozun bütçesi", { exact: true }) });
  await supplement.locator(":scope > summary").press("Enter");
  await expect(supplement.getByText(/^Ek pratik\. 2026 TTKB/)).toBeVisible();
  await supplement.getByRole("button", { name: "İlk adımı göster", exact: true }).press("Enter");
  await expect(supplement).toContainText("6 CO₂, iki adet 3 CO₂ paketidir.");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});

test("Dört klasik enerji dersi çevrimdışı açılıp ilk çözümünde ilgili şekli gösterir", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);

  for (const [lesson, title, figureTitle] of [
    ["ayt-fotosentez-genel", "Fotosentezde açığa çıkan oksijenin kaynağını bul", "İki evre birbiriyle bağlantılıdır"],
    ["ayt-fotosentez-tepkimeler", "Fotosentezin iki evresini ürünlerinden tanı", "İki evre birbiriyle bağlantılıdır"],
    ["solunum-oksijenli-bilanco", "Glikozdan oksijene giden yolu bölmelerde izle", "Hangi evre hangi bölmede?"],
    ["ayt-fermantasyon", "Ekmek kabarırken yoğurt neden ekşir?", "Ekmek ve yoğurtta ürünleri izle"],
  ]) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const example = page.locator(".worked-example").first();
    const heading = example.locator(":scope > summary");
    await expect(heading).toHaveText(title);
    await heading.press("Enter");
    await example.getByRole("button", { name: "İlk adımı göster" }).press("Enter");
    await expect(example.locator(`[data-section-figure="${figureTitle}"]`).getByRole("img")).toBeVisible();
  }
});
