import { expect, test } from "@playwright/test";
import {
  vakfiyeBookletUrl,
  vakfiyeEvidenceTitle,
} from "../../src/learning/ottomanVakfiyeEvidence";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("links the real 2026 TYT source and compares evidence in both readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  await openCourse(page, { lesson: "osmanli-medeniyeti", search: "Osmanlı medeniyeti" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-medeniyeti"],
    [".cheat-section", "cheatsheets?topic=detail-235"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${vakfiyeEvidenceTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("link", { name: "2026 TYT Sosyal Bilimler · 3. soru" }))
      .toHaveAttribute("href", `${vakfiyeBookletUrl}#page=17`);
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(5);
    const firstClaim = table.getByRole("row").filter({
      has: page.getByRole("rowheader", { name: "Kurucunun ölümüyle sona erer.", exact: true }),
    });
    await expect(firstClaim.getByRole("cell", { name: "Ulaşılamaz", exact: true })).toBeVisible();
    await expect(table.getByRole("cell", { name: "Desteklenir", exact: true })).toHaveCount(4);
    const advance = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure).toContainText("Kurucunun ayırdığı mallar");
    for (const text of ["Gelirin hangi hayır işlerine", "Vakfiye kadı huzurunda", "Yöneticiye dair bilgi bir bitiş tarihi vermez"]) {
      await advance.press("Enter");
      await expect(figure).toContainText(text);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (reader === ".guide-section") {
      const drawing = figure.getByRole("img");
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("vakfiye-kanitlari.png"), animations: "disabled" });
      const archiveEntry = page.locator(".osym-panel .osym-pattern").filter({ hasText: "Osmanlı vakıf kuruluş sürecini" });
      await expect(archiveEntry).toHaveCount(1);
      await expect(archiveEntry.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)" }))
        .toHaveAttribute("href", `${vakfiyeBookletUrl}#page=17`);
    }
  }
  for (const topicId of ["detail-235", "detail-238"]) {
    await page.goto(`./#/topic?id=${topicId}&mode=questions`);
    const example = page.locator(".past-exam-reference").filter({
      has: page.getByRole("heading", { name: "Vakfiye kaydında çıkarım sınırı", exact: true }),
    });
    await expect(example).toHaveCount(1);
    await expect(example.getByRole("rowheader", { name: "Tahsis", exact: true })).toBeVisible();
    if (topicId === "detail-238") {
      await expect(example.getByRole("cell", { name: "Kapanış koşulu belirtilmiyor.", exact: true })).toBeVisible();
      await example.getByRole("button", { name: "Yeniden düşün", exact: true }).press("Enter");
    }
    await expect(example.getByRole("rowheader", { name: "Kurucunun ölümünde kapanış", exact: true })).toHaveCount(0);
    await example.getByRole("button", { name: "Çözümü adım adım aç", exact: true }).press("Enter");
    await expect(example.getByRole("cell", { name: "Kira", exact: true })).toBeVisible();
    const next = example.getByRole("button", { name: "Sonraki çözüm adımı", exact: true });
    await next.press("Enter");
    await expect(example.getByRole("rowheader", { name: "Sorumluluk", exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(example.getByRole("cell", { name: "Kapanış koşulu belirtilmiyor.", exact: true })).toBeVisible();
    const source = example.getByText("Doğrulanmış sınav kaydı", { exact: true });
    const key = example.getByRole("link", { name: "Resmî cevap anahtarı (internet)" });
    if (!(await key.isVisible())) await source.press("Enter");
    await expect(example).toContainText("Resmî cevap: A.");
    await expect(example.getByRole("link", { name: "Resmî kaynak kaydı (internet)" }))
      .toHaveAttribute("href", `${vakfiyeBookletUrl}#page=17`);
    await expect(example.getByRole("link", { name: "Resmî cevap anahtarı (internet)" }))
      .toHaveAttribute("href", `${vakfiyeBookletUrl}#page=45`);
  }
  expect(learning(await storage(page))).toEqual(before);
});
