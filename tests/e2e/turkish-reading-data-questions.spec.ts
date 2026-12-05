import { expect, test } from "@playwright/test";
import { captureStudyDiagram, learning, openCourse, prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";

test("Türkçe veri sorularında ay ve yüzde eksenleri yardım kaydından sonra okunur", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "metin-tablo-gorsel-yorumlama", search: "görsel", title: "Metin, tablo ve görsel: veriyi kapsamıyla yorumla" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const panel = page.locator(".question-panel");
  await panel.locator(".answer-options .answer").first().click();
  await panel.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await panel.getByRole("button", { name: "Sonraki soru", exact: true }).click();

  const initial = panel.getByRole("figure", { name: "Depoda ay sonu su miktarı", exact: true });
  await expect(initial.getByRole("img")).toHaveAccessibleDescription(/1. ay 56, 2. ay 63, 3. ay 59 ve 4. ay 68/);
  await captureStudyDiagram(page, initial.getByRole("img"), info.outputPath("ay-sonu.png"));
  const before = learning(await storage(page));
  const hint = panel.getByRole("figure", { name: "Eksenlerin görevini ayır", exact: true });
  const change = panel.getByRole("figure", { name: "İkinci ve üçüncü ayı karşılaştır", exact: true });
  await expect(hint).toHaveCount(0);
  await expect(change).toHaveCount(0);
  await panel.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.getByRole("cell", { name: "Su miktarı (m³)", exact: true })).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await panel.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const next = panel.getByRole("button", { name: "Sonraki adım", exact: true });
  await pressRecordedHelpStep(page, next, 3);
  await expect(change).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 4);
  await expect(change.getByRole("img")).toHaveAccessibleDescription(/63’ten 59 metreküpe iner/);
  await pressRecordedHelpStep(page, next, 5);
  await expect(panel.getByRole("cell", { name: "−4 m³", exact: true })).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  expect(learning(await storage(page))).toEqual({
    ...before, draft: { ...before.draft, helpLevel: 5, helpPanelCount: 5, hint: true },
  });
  await panel.locator(".answer-options .answer").nth(2).click();
  await panel.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
    questionId: "metin-tablo-gorsel-yorumlama-024-2", assisted: true, correct: true,
  });
  await panel.getByRole("button", { name: "Sonraki soru", exact: true }).click();

  const recorded = panel.getByRole("figure", { name: "Salona göre kapasite ve katılım", exact: true });
  await expect(recorded.getByRole("row", { name: "A 70 kişi 42 kişi", exact: true })).toBeVisible();
  const attendance = panel.getByRole("figure", { name: "Katılan kişi sayısı", exact: true });
  const percentage = panel.getByRole("figure", { name: "Salona göre doluluk yüzdesi", exact: true });
  await expect(attendance).toHaveCount(0);
  await expect(percentage).toHaveCount(0);
  await panel.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await pressRecordedHelpStep(page, next, 2);
  await expect(panel.getByRole("heading", { name: "Çözüm yolu", exact: true })).toBeVisible();
  await expect(attendance).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 3);
  await expect(attendance.getByRole("img")).toHaveAccessibleDescription(/A salonu 42, B salonu 35/);
  await expect(percentage).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 4);
  await expect(percentage.getByRole("img")).toHaveAccessibleDescription(/A salonunun doluluğu yüzde 60, B salonunun doluluğu yüzde 70/);
  await captureStudyDiagram(page, percentage.getByRole("img"), info.outputPath("doluluk.png"));
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  const assistedDraft = (await storage(page)).draft;
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(recorded).toBeVisible();
  expect((await storage(page)).draft).toEqual(assistedDraft);
});
