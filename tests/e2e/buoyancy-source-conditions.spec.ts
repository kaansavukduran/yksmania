import { expect, test } from "@playwright/test";
import { buoyancySourceConditionsTitle } from "../../src/learning/buoyancySourceConditions";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares immersion constraints and opens the verified source example offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [path, section] of [
    ["./#/lesson?id=sivilarin-kaldirma-kuvveti", ".guide-section"],
    ["./#/cheatsheets?topic=detail-126", ".cheat-section"],
  ]) {
    await page.goto(path);
    const selector = `${section} figure[data-section-figure="${buoyancySourceConditionsTitle}"]`;
    const diagram = page.locator(selector);
    await expect(diagram).toContainText("Batan hacim 0,55 L");
    const density = diagram.getByRole("slider", { name: "Sıvı özkütlesi" });
    await density.press("ArrowRight");
    await expect(diagram).toContainText("Batan hacim 0,5 L");
    await expect(diagram).toContainText("Yukarı kaldırma 5,5 N");
    await diagram.getByRole("button", { name: "Tam batık bırakıldı", exact: true }).press("Enter");
    await expect(diagram).toContainText("Batan hacim 1 L");
    await expect(diagram).toContainText("İlk net kuvvet 5,5 N yukarı");
    await diagram.getByRole("button", { name: "Alttan ipe bağlı", exact: true }).press("Enter");
    await expect(diagram).toContainText("İp 5,5 N aşağı çeker");
    await expect(diagram.getByRole("img").getByText("T", { exact: true })).toBeVisible();
    const row = page.locator(section).filter({ has: page.getByRole("heading", { name: buoyancySourceConditionsTitle, exact: true }) });
    await expect(row.getByRole("columnheader")).toHaveText(["Durum", "Kuvvetler", "Önce kontrol et"]);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
  }

  await page.goto("./#/topic?id=detail-126&mode=questions");
  const source = page.locator(".past-exam-reference").filter({ has: page.getByRole("heading", { name: "Serbest yüzen cisimde yoğunluk değişimi", exact: true }) });
  const original = source.getByRole("figure", { name: "Başlangıçta serbest yüzen blok", exact: true });
  await expect(original.getByRole("img")).toHaveAccessibleDescription(/ipe bağlı değil ve kaba değmiyor/);
  await expect(source.getByRole("figure", { name: "Yoğun sıvıda denge", exact: true })).toHaveCount(0);
  await source.getByRole("button", { name: "Çözümü adım adım aç", exact: true }).press("Enter");
  await expect(source.getByRole("figure", { name: "Düşey denge", exact: true }).getByRole("math")).toBeVisible();
  await source.getByRole("button", { name: "Sonraki çözüm adımı", exact: true }).press("Enter");
  await expect(source.getByRole("figure", { name: "Aynı sıvı kütlesini yer değiştir", exact: true })).toBeVisible();
  await source.getByRole("button", { name: "Sonraki çözüm adımı", exact: true }).press("Enter");
  await expect(source.getByRole("figure", { name: "Yoğun sıvıda denge", exact: true })).toBeVisible();
  await expect(source).toContainText("5,5 N olarak kalır");
  await source.getByText("Doğrulanmış sınav kaydı", { exact: true }).press("Enter");
  await expect(source.getByRole("link", { name: "Resmî kaynak kaydı (internet)", exact: true })).toHaveAttribute("href", /tyt_yks_2020\.pdf#page=37$/);
  await expect(source.getByRole("link", { name: "Resmî cevap anahtarı (internet)", exact: true })).toHaveAttribute("href", /tyt_yks_2020\.pdf#page=44$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
