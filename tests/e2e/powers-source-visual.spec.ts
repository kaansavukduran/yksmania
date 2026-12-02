import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("both source givens and the per-school diagram open in the offline lesson and sheet", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-mat-uslu-sayilar-kaynak-039";
  const selector = 'figure[data-section-figure="Günlük veriyi birim başına ölçekle"]';
  for (const [path, section] of [
    [`./#/lesson?id=${lesson}`, ".guide-section"],
    [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"],
  ]) {
    await page.goto(path);
    const figure = page.locator(`${section} ${selector}`);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByRole("img").getByText("6 milyon ekmek / gün")).toBeVisible();
    await expect(figure.getByRole("img").getByText("3 günlük miktar → 2 okul")).toBeVisible();
    await expect(figure).not.toContainText("729");
    await next.press("Enter");
    await expect(figure.getByRole("img").getByText("9 milyon", { exact: true })).toHaveCount(2);
    await next.press("Enter");
    await expect(figure).toContainText("7,29 × 10⁸");
    const slider = figure.getByRole("slider", { name: "Hedef okul sayısı" });
    await slider.press("Home");
    await slider.press("ArrowRight");
    await expect(figure).toContainText("1,8 × 10⁷");
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    expect((await page.evaluate(svgLayoutAudit, { scope: `${section} ${selector}`, figuresOnly: true, explore: true })).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("counts actual factors and marks both source values on an offline logarithmic axis", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-mat-uslu-sayilar-kaynak-039";
  for (const [path, section] of [
    [`./#/lesson?id=${lesson}`, ".guide-section"],
    [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"],
  ]) {
    await page.goto(path);
    const anatomySelector = `${section} figure[data-section-figure="Çarpan sayısını sıkıştıran bir yazım"]`;
    const anatomy = page.locator(anatomySelector);
    await expect(anatomy).toContainText("2⁴ = 2 · 2 · 2 · 2 = 16");
    const count = anatomy.getByRole("slider", { name: "Çarpan sayısı" });
    await count.press("End");
    await expect(anatomy).toContainText("2⁵ = 2 · 2 · 2 · 2 · 2 = 32");
    expect((await page.evaluate(svgLayoutAudit, { scope: anatomySelector, figuresOnly: true, explore: true })).issues).toEqual([]);

    const axisSelector = `${section} figure[data-section-figure="10’un kuvvetlerinde gerçek konum"]`;
    const axis = page.locator(axisSelector);
    const graphic = axis.getByRole("img");
    await expect(graphic.getByText("8,1 × 10⁸", { exact: true })).toBeVisible();
    await expect(axis).toContainText("8,9085");
    await expect(graphic.getByText("10⁹", { exact: true })).toBeVisible();
    await axis.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(graphic.getByText("4,2 × 10⁻⁴", { exact: true })).toBeVisible();
    await expect(axis).toContainText("0,00042");
    expect((await page.evaluate(svgLayoutAudit, { scope: axisSelector, figuresOnly: true, explore: true })).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("separates starting stock from completed decay rounds offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const lesson = "tyt-mat-uslu-sayilar-kaynak-039";
  for (const [path, section] of [
    [`./#/lesson?id=${lesson}`, ".guide-section"],
    [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"],
  ]) {
    await page.goto(path);
    const scope = `${section} figure[data-section-figure="Yüzde azalmadan kalan çarpana geç"]`;
    const model = page.locator(scope);
    const next = model.getByRole("button", { name: "İleri", exact: true });
    const slider = model.getByRole("slider", { name: "Her turdaki azalma" });
    await expect(model).toContainText("Henüz tur tamamlanmadı. Başlangıç 800 birim.");
    await expect(model.getByRole("img").getByText("400", { exact: true })).toHaveCount(0);
    for (const step of ["1. tur: 800 × 0,5 = 400", "2. tur: 400 × 0,5 = 200", "3. tur: 200 × 0,5 = 100"]) {
      await next.press("Enter");
      await expect(model).toContainText(step);
    }
    await slider.press("End");
    await expect(model).toContainText("3. tur: 0 × 0 = 0");
    await slider.press("Home");
    await expect(model).toContainText("3. tur: 800 × 1 = 800");
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("opens the exact common-base gaps and ungraded recall in normal offline study", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-mat-uslu-sayilar-kaynak-039";
  for (const [path, section] of [
    [`./#/lesson?id=${lesson}`, ".guide-section"],
    [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"],
  ]) {
    await page.goto(path);
    const selector = `${section} figure[data-section-figure="Ortak tabanı kurarken üç boşluğu doldur"]`;
    const figure = page.locator(selector);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const answer = figure.getByRole("img").getByText("3³ = 27", { exact: true });
    await expect(figure.getByRole("img").getByText("9 = 3 üzeri □", { exact: true })).toBeVisible();
    await expect(answer).toHaveCount(0);
    await next.press("Enter");
    await expect(figure).toContainText("9 = 3² ve 27 = 3³");
    await next.press("Enter");
    await expect(figure).toContainText("4 + 3 = 7");
    await expect(answer).toHaveCount(0);
    await next.press("Enter");
    await expect(answer).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
  }
  const card = page.locator(".cheat-recall-card").filter({ hasText: "üç boşluk" });
  await expect(card).not.toContainText("Sırasıyla 2, 3 ve 7");
  await card.getByRole("button", { name: "Yanıtı göster", exact: true }).press("Enter");
  await expect(card).toContainText("Sırasıyla 2, 3 ve 7");
  expect(learning(await storage(page))).toEqual(before);
});

test("reads the same seven exponent methods by their conditions in the offline sheet", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-mat-uslu-sayilar-kaynak-039";
  for (const [path, region] of [
    [`./#/lesson?id=${lesson}`, "Yöntemi işlemin yapısına göre seç tablosu"],
    [`./#/cheatsheets?topic=topic-${lesson}`, "Yöntem, denetim ve hatırlama tablosu"],
  ]) {
    await page.goto(path);
    const table = page.getByRole("region", { name: region, exact: true });
    await expect(table.getByRole("columnheader")).toHaveText(["Soruda ne var?", "İlk hamle", "Koşulu kontrol et"]);
    await expect(table.getByRole("row")).toHaveCount(8);
    await expect(table.getByRole("row").filter({ hasText: "İki kuvvet eşit" })).toContainText("pozitif ve 1’den farklı");
    await expect(table.getByRole("row").filter({ hasText: "Ortak pozitif tabanda karşılaştırma" })).toContainText("üs büyüdükçe değer küçülür");
    await expect(table.getByRole("row").filter({ hasText: "Katlanarak değişme" })).toContainText("Başlangıcı 0. adıma yaz");
    for (const cell of await table.getByRole("row").nth(1).getByRole("cell").all()) {
      const header = await cell.getAttribute("headers");
      expect(header).toBeTruthy();
      expect(await page.evaluate((id) => document.getElementById(id ?? "")?.getAttribute("scope"), header)).toBe("col");
    }
    await table.focus();
    await expect(table).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("compares two methods for four source examples with both offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-mat-uslu-sayilar-kaynak-039";
  const methods = [
    ["Eşit kuvvetler", "262.144 = 262.144", "8⁶ = (2³)⁶ = 2¹⁸"],
    ["Aynı üs", "100.000", "10⁵"],
    ["Ortak kuvvet", "100", "4 · 5ⁿ"],
    ["Bilimsel gösterim", "42 ÷ 100.000", "4,2 × 10⁻⁴"],
  ];
  for (const [path, section] of [
    [`./#/lesson?id=${lesson}`, ".guide-section"],
    [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"],
  ]) {
    await page.goto(path);
    const scope = `${section} figure[data-section-figure="Aynı sonucu iki yöntemle bul"]`;
    const model = page.locator(scope);
    await model.getByRole("img").getByText("0,00042", { exact: true }).click();
    await expect(model.getByRole("img").getByText("42 ÷ 100.000", { exact: true })).toBeVisible();
    for (const [label, usual, compact] of methods) {
      const chart = model.getByRole("img");
      await model.getByRole("button", { name: label, exact: true }).press("Enter");
      await expect(chart.getByText(usual, { exact: true })).toBeVisible();
      await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(chart.getByText(compact, { exact: true })).toBeVisible();
      await expect(model).toContainText("Geçerlilik koşulu");
      await model.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    }
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
  }
  expect(learning(await storage(page))).toEqual(before);
});
