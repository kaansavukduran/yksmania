import { expect, test } from "@playwright/test";
import { polymerPatternsTitle, polymerProductUsesTitle, polymerRecyclingTitle } from "../../src/learning/mebiPolymerPatterns";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares polymer sequences, product drawings and recycling offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=polimer-kozmetik-ilac", ".guide-section"],
    ["./#/cheatsheets?topic=detail-192", ".cheat-section"],
    ["./#/academy?id=polimer-ustasinin-tekrar-kalibi", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: polymerPatternsTitle }).press("Enter");
    }
    const scope = `${section} figure[data-section-figure="${polymerPatternsTitle}"]`;
    const chain = page.locator(scope);
    const svg = chain.getByRole("img");
    for (const [index, letters] of ["AAAAAAAA", "ABABABAB", "AAAABBBB"].entries()) {
      if (index > 0) await chain.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect.poll(async () => (await svg.locator("text").allTextContents()).filter((letter) => letter === "A" || letter === "B").join("")).toBe(letters);
    }
    await expect(svg.getByText("A: 4 · B: 4", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (section !== ".academy-example") {
      const productScope = `${section} figure[data-section-figure="${polymerProductUsesTitle}"]`;
      const products = page.locator(productScope);
      const productSvg = products.getByRole("img");
      for (const [index, label] of ["Eldiven", "Ambalaj filmi", "Koruyucu giysi", "İçecek şişesi", "Kaplamalı tava", "Tek kullanımlık tabak", "Pencere profili"].entries()) {
        if (index > 0) await products.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(productSvg.getByText(label, { exact: true })).toBeVisible();
      }
      const productTable = page.locator(section).filter({ has: page.getByRole("heading", { name: polymerProductUsesTitle, exact: true }) }).getByRole("table");
      await expect(productTable.getByRole("row")).toHaveCount(8);
      const recycleScope = `${section} figure[data-section-figure="${polymerRecyclingTitle}"]`;
      const recycle = page.locator(recycleScope);
      await expect(recycle).toContainText("yerel toplama sistemine bağlıdır");
      await recycle.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(recycle).toContainText("tür ve kaliteye göre ayrılır");
      await recycle.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(recycle).toContainText("yeni ürünün girdisi olabilir");
      for (const alternateScope of [productScope, recycleScope]) {
        expect(await page.evaluate(svgLayoutAudit, { scope: alternateScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
      }
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
