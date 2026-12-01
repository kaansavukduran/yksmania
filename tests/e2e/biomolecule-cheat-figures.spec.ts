import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";
import { enzymeEnergyFigureTitle } from "../../src/learning/enzymeEnergyExample";

test("Temel bileşiklerin dört Kopya Kağıdı konudaki şekli ve adım çizimini çevrimdışı açar", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const figures = (title: string) => `[data-section-figure="${title}"]`;
  for (const [topic, section, exercise, solution] of [
    ["detail-7", "Peptit bağını doğru say", "Dokuz amino asidi bir ve üç zincirde karşılaştır", "Peptit bağını doğru say"],
    ["detail-8", "Enerji grafiğinde başlangıç, tepe ve ürünü ayrı oku", "Enerji düzeylerini engel verisinden kur", enzymeEnergyFigureTitle],
    ["detail-9", "İki çözünürlük grubunu ayrı tut", "İki özellikten anonim vitaminleri tanı", "İki çözünürlük grubunu ayrı tut"],
    ["detail-10", "Üç parçayı birleştir: baz, şeker, fosfat", "A bazını koru, bütünü yeniden adlandır", "Bazları iki farklı ölçütle sınıflandır"],
  ]) {
    await page.goto(`./#/cheatsheets?topic=${topic}`);
    const model = page.locator(".cheat-sections").locator(figures(section));
    await expect(model.getByRole("img")).toBeVisible();
    if (topic === "detail-10") {
      for (let i = 0; i < 2; i++) await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(model).toContainText("= nükleotit");
    }
    const example = page.locator(".worked-example").filter({ has: page.getByText(exercise, { exact: true }) });
    await example.locator(":scope > summary").press("Enter");
    await expect(example.locator(figures(solution))).not.toBeVisible();
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    const diagram = example.locator(figures(solution)).first();
    await expect(diagram.getByRole("img")).toBeVisible();
    if (topic === "detail-8") {
      await diagram.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(diagram).toContainText("geri engel 10 kJ/mol");
      await diagram.getByRole("img").screenshot({ path: info.outputPath("enerji-iki-yol-320.png") });
      expect((await page.evaluate(svgLayoutAudit, { scope: figures(solution), explore: true })).issues).toEqual([]);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
