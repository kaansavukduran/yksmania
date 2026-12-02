import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("keeps original figures, hints and step solutions in their roles offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/topic?id=detail-125&mode=questions");
  const cases = [
    {
      name: "Yüklü römorkta temas alanı",
      root: ["Başlangıç", "I. Daha geniş temas", "II. Daha az yük", "III. Ayrı geçiş"],
      hint: "Yük ve temas alanı",
      steps: ["Başlangıç basıncı", "Dört düzenin basıncı", "III. Ayrı geçiş"],
      result: "I ve II basıncı azaltır.",
      file: "tyt_yks_2021.pdf",
    },
    {
      name: "Geniş ve dar kesitte su jeti",
      root: ["K kesitinde küçük çıkış", "L kesitinde küçük çıkış", "Sürat ve yükselme adayları"],
      hint: "Eşit debi",
      steps: ["Süreklilik", "İki kesitin basınç farkı", "Jetlerin farkı"],
      result: "Satır III. L’de sürat 4 m/s ve K’de su 0,6 m daha yükseğe çıkar.",
      file: "yks_2022_tyt.pdf",
    },
  ];
  for (const entry of cases) {
    await page.setViewportSize({ width: 320, height: 860 });
    const source = page.locator(".past-exam-reference").filter({ has: page.getByRole("heading", { name: entry.name, exact: true }) });
    const figure = (name: string) => source.getByRole("figure", { name, exact: true });
    for (const title of entry.root) await expect(figure(title)).toBeVisible();
    if (entry.file === "yks_2022_tyt.pdf") {
      const column = figure("Sürat ve yükselme adayları").getByRole("columnheader", { name: "No", exact: true });
      expect(await column.evaluate((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return range.getClientRects().length;
      })).toBe(1);
    }
    await expect(figure(entry.hint)).toBeHidden();
    await expect(figure(entry.steps[0])).toHaveCount(0);
    await expect(source.getByText(entry.result, { exact: false })).toHaveCount(0);
    await source.getByText("İpucu", { exact: true }).press("Enter");
    await expect(figure(entry.hint).getByRole("math")).toBeVisible();
    await expect(figure(entry.steps[0])).toHaveCount(0);
    await source.getByRole("button", { name: "Çözümü adım adım aç" }).press("Enter");
    await expect(figure(entry.steps[0])).toBeVisible();
    await expect(figure(entry.steps[1])).toHaveCount(0);
    const next = source.getByRole("button", { name: "Sonraki çözüm adımı" });
    await next.press("Enter");
    await expect(figure(entry.steps[1])).toBeVisible();
    await next.press("Enter");
    await expect(figure(entry.steps[2]).last()).toBeVisible();
    await expect(source.getByText(entry.result, { exact: false })).toBeVisible();
    await source.getByText("Doğrulanmış sınav kaydı", { exact: true }).press("Enter");
    const sourceUrl = await source.getByRole("link", { name: "Resmî kaynak kaydı (internet)" }).getAttribute("href");
    const answerUrl = await source.getByRole("link", { name: "Resmî cevap anahtarı (internet)" }).getAttribute("href");
    expect(sourceUrl?.endsWith(`/${entry.file}#page=38`)).toBe(true);
    expect(answerUrl?.endsWith(`/${entry.file}#page=45`)).toBe(true);
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
