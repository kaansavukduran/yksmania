import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const trendsTitle = "Periyodik eğilimlerde iki yönü karşılaştır";
const oxidesTitle = "Üçüncü periyot oksitlerinde davranış değişir";
const ionizationTitle = "Ardışık iyonlaşmada iç katman sıçraması";

test("reads all eight trends and five oxide cases offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=periyodik-sistem", ".guide-section"],
    ["./#/cheatsheets?topic=detail-146", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${trendsTitle}"]`;
    const trends = page.locator(scope);
    const cases = [
      ["Atom yarıçapı.", "Sağa: Küçülür", "Aşağı: Büyür"],
      ["Birinci iyonlaşma enerjisi.", "Sağa: Artar", "Aşağı: Azalır"],
      ["Elektronegatiflik.", "Sağa: Artar", "Aşağı: Azalır"],
      ["İlk elektron ilgisi.", "Sağa: Daha çok enerji açığa çıkar", "Aşağı: Daha az enerji açığa çıkar"],
      ["Metalik özellik.", "Sağa: Azalır", "Aşağı: Artar"],
      ["Ametalik özellik.", "Sağa: Artar", "Aşağı: Azalır"],
      ["Oksitlerin asidik karakteri.", "Sağa: Genelde artar", "Aşağı: Genelde azalır"],
      ["Oksitlerin bazik karakteri.", "Sağa: Genelde azalır", "Aşağı: Genelde artar"],
    ];
    for (const [index, [label, across, down]] of cases.entries()) {
      if (index > 0) await trends.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(trends.getByRole("img").getByText(across, { exact: true })).toBeVisible();
      await expect(trends.getByRole("img").getByText(down, { exact: true })).toBeVisible();
      await expect(trends.locator(".sf-readout")).toContainText(label);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    const oxideScope = `${section} figure[data-section-figure="${oxidesTitle}"]`;
    const oxide = page.locator(oxideScope);
    const oxides = [["Na₂O", "Bazik"], ["MgO", "Bazik"], ["Al₂O₃", "Amfoter"], ["SiO₂", "Asidik"], ["P₄O₁₀", "Asidik"]];
    for (const [index, [formula, classification]] of oxides.entries()) {
      if (index > 0) await oxide.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(oxide.getByRole("img").getByText(formula, { exact: true })).toBeVisible();
      await expect(oxide.getByRole("img").getByText(classification, { exact: true })).toBeVisible();
    }
    expect(await page.evaluate(svgLayoutAudit, { scope: oxideScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("solves all three source ionization series and keeps absent steps empty", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=iyonlasma-enerjisi", ".guide-section"],
    ["./#/cheatsheets?topic=detail-150", ".cheat-section"],
    ["./#/academy?id=iyonlasmanin-buyuk-basamagi", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: ionizationTitle }).press("Enter");
    }
    const scope = `${section} figure[data-section-figure="${ionizationTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("İE₄ ÷ İE₃ ≈ 6,83");
    for (const [label, jump, absent] of [["X", "İE₂ ÷ İE₁ ≈ 14,02", "İE₄"], ["Y", "İE₃ ÷ İE₂ ≈ 8,49", "İE₅"]]) {
      await figure.getByRole("button", { name: label, exact: true }).press("Enter");
      await expect(figure.locator(".sf-readout")).toContainText(jump);
      await expect(figure.getByRole("img").getByText(absent, { exact: true })).toHaveCount(0);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("compares the source alkali radius group with the existing second group", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=atom-capi-karsilastirma");
  const title = "Aynı grupta yeni katman eklenir";
  const scope = `.guide-section figure[data-section-figure="${title}"]`;
  const figure = page.locator(scope);
  await expect(figure).toContainText("Be < Mg < Ca");
  await figure.getByRole("button", { name: "1A · Li, Na, K", exact: true }).press("Enter");
  const slider = figure.getByRole("slider", { name: "Periyot", exact: true });
  await slider.press("Home");
  await expect(figure).toContainText("Li: 2,1 → 2 katman");
  await slider.press("End");
  await expect(figure).toContainText("K: 2,8,8,1 → 4 katman");
  await expect(figure).toContainText("Li < Na < K");
  expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  expect(learning(await storage(page))).toEqual(before);
});
