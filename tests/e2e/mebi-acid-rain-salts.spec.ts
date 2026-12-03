import { expect, test } from "@playwright/test";
import { acidRainEffectsTitle, cleanerLabelSafetyTitle, saltIonMotionTitle, saltUsesTitle } from "../../src/learning/mebiAcidRainAndSalts";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows acid effects in the lesson, sheet and Aion chapter offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=hayatimizda-asit-baz", ".guide-section"],
    ["./#/cheatsheets?topic=detail-190", ".cheat-section"],
    ["./#/academy?id=kirec-arsivinin-uc-kimligi", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: acidRainEffectsTitle }).press("Enter");
    } else {
      const table = page.locator(section).filter({ has: page.getByRole("heading", { name: "Kaynak ile etkilenen yer ayrı olabilir", exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(5);
      await expect(page.getByText("Aynı yağışta neden iki göl aynı değişmez?", { exact: true })).toBeVisible();
      const safetyScope = `${section} figure[data-section-figure="${cleanerLabelSafetyTitle}"]`;
      const safety = page.locator(safetyScope);
      const next = safety.getByRole("button", { name: "İleri", exact: true });
      await expect(safety.getByRole("img").getByText("Etiketli kap", { exact: true })).toBeVisible();
      await next.press("Enter");
      await next.press("Enter");
      await expect(safety.getByRole("img").getByText("Karıştırma", { exact: true })).toBeVisible();
      await expect(safety).toContainText("Çamaşır suyunu başka temizlik ürünü veya dezenfektanla karıştırma.");
      expect(await page.evaluate(svgLayoutAudit, { scope: safetyScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
    const scope = `${section} figure[data-section-figure="${acidRainEffectsTitle}"]`;
    const figure = page.locator(scope);
    for (const [index, label] of ["Yüzey aşınması", "İyon hareketi", "Besin stresi", "pH değişimi"].entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("img").getByText(label, { exact: true })).toBeVisible();
    }
    await expect(figure).toContainText("tamponlama kapasitesi");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("distinguishes immobile crystal ions, mobile liquid ions and five salts offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=asit-baz-tuz-ozellikleri", ".guide-section"],
    ["./#/cheatsheets?topic=detail-187", ".cheat-section"],
  ]) {
    await page.goto(route);
    const ionScope = `${section} figure[data-section-figure="${saltIonMotionTitle}"]`;
    const motion = page.locator(ionScope);
    const ions = motion.getByRole("img");
    await expect(ions.getByText("İyonlar örgüde kalır", { exact: true })).toBeVisible();
    await expect(ions.getByText("+", { exact: true })).toHaveCount(3);
    await expect(ions.getByText("−", { exact: true })).toHaveCount(3);
    await expect(ions.locator("line")).toHaveCount(0);
    await motion.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(ions.locator("line")).toHaveCount(6);
    await motion.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(ions.getByText("Sulu çözelti", { exact: true })).toBeVisible();
    await expect(ions.locator("line")).toHaveCount(6);
    const table = page.locator(section).filter({ has: page.getByRole("heading", { name: "Tanıdık tuzları karıştırma", exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(6);
    const usesScope = `${section} figure[data-section-figure="${saltUsesTitle}"]`;
    const uses = page.locator(usesScope);
    for (const [index, formula] of ["NaCl", "CaCO₃", "NaHCO₃", "Na₂CO₃", "NH₄Cl"].entries()) {
      if (index > 0) await uses.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(uses.getByRole("img").getByText(formula, { exact: true })).toBeVisible();
    }
    await expect(uses.getByRole("img").getByText("Asidik çözelti", { exact: true })).toBeVisible();
    for (const scope of [ionScope, usesScope]) {
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
