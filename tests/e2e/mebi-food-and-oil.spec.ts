import { expect, test } from "@playwright/test";
import { foodLabelComparisonTitle, foodProcessingTitle, oilAppearanceTitle, oilOxidationTitle } from "../../src/learning/mebiFoodAndOil";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares food labels, processing and oil conditions offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=polimer-gida-ilac-yag", ".guide-section"],
    ["./#/cheatsheets?topic=detail-193", ".cheat-section"],
    ["./#/academy?id=kantin-etiketinin-gizli-paydasi", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: foodLabelComparisonTitle }).press("Enter");
    }
    const foodScope = `${section} figure[data-section-figure="${foodLabelComparisonTitle}"]`;
    const foods = page.locator(foodScope);
    await expect(foods.getByRole("img").getByText("Taze gıda", { exact: true })).toBeVisible();
    await foods.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(foods.getByRole("img").getByText("Konserve örneği", { exact: true })).toBeVisible();
    await expect(foods.getByRole("img").getByText("Ürün etiketi", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: foodScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (section !== ".academy-example") {
      const treatmentScope = `${section} figure[data-section-figure="${foodProcessingTitle}"]`;
      const treatment = page.locator(treatmentScope);
      const drawing = treatment.getByRole("img");
      for (const [index, label] of ["Koruyucu", "Renklendirici", "Emülgatör", "Tatlandırıcı", "Pastörizasyon", "UHT"].entries()) {
        if (index > 0) await treatment.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(drawing.getByText(label, { exact: true })).toBeVisible();
        await expect(drawing.getByText(index < 4 ? "Bileşen" : "Isıl işlem", { exact: true })).toBeVisible();
      }
      const table = page.locator(section).filter({ has: page.getByRole("heading", { name: "Katkı maddesinin adı değil görevi sorulur", exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(7);
      const appearanceScope = `${section} figure[data-section-figure="${oilAppearanceTitle}"]`;
      const oil = page.locator(appearanceScope);
      await expect(oil.getByRole("img").getByText("Yayılabilir katı", { exact: true })).toBeVisible();
      await oil.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(oil.getByRole("img").getByText("Sıvı yağ", { exact: true })).toBeVisible();

      const oxidationScope = `${section} figure[data-section-figure="${oilOxidationTitle}"]`;
      const oxidation = page.locator(oxidationScope);
      for (const [index, factor] of ["Isı, hava, ışık", "Aşırı ısıtma", "Isı geçmişi"].entries()) {
        if (index > 0) await oxidation.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(oxidation.getByRole("img").getByText(factor, { exact: true })).toBeVisible();
      }
      await expect(page.getByText("Aynı yağ iki farklı yerde saklanırsa", { exact: true })).toBeVisible();
      for (const scope of [treatmentScope, appearanceScope, oxidationScope]) {
        expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
      }
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
