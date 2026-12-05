import { expect, test } from "@playwright/test";
import {
  ottomanSuccessionBookletUrl, ottomanSuccessionReference,
} from "../../src/learning/ottomanSuccessionEvidence";
import { expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test("distinguishes two events in 1571 and links the verified 2023 AYT source", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "dunya-gucu-osmanli", search: "Dünya Gücü Osmanlı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const route of ["lesson?id=dunya-gucu-osmanli", "cheatsheets?topic=detail-236"]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const timeline = page.locator('figure[data-section-figure="Olay listesinden gerekçeli yoruma geç"]');
    await expect(timeline).toHaveCount(1);
    await expect(timeline.getByRole("link", { name: "OGM Tarih 10 · 1571 çizelgesi" }))
      .toHaveAttribute("href", "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=140");
    const graphic = timeline.getByRole("img");
    await expect(graphic.getByText("1571 Kıbrıs", { exact: true })).toBeVisible();
    await expect(graphic.getByText("1571 İnebahtı", { exact: true })).toBeVisible();
    await expect(graphic.getByText("1571 Kıbrıs ve İnebahtı", { exact: true })).toHaveCount(0);
    const choices = timeline.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç" });
    const cyprus = choices.getByRole("button", { name: "1571 Kıbrıs", exact: true });
    const lepanto = choices.getByRole("button", { name: "1571 İnebahtı", exact: true });
    await cyprus.press("Enter");
    await expect(cyprus).toHaveAttribute("aria-pressed", "true");
    await expect(timeline.locator(".sf-pick-card")).toContainText("Kıbrıs Venedik’ten alındı");
    await lepanto.press("Enter");
    await expect(lepanto).toHaveAttribute("aria-pressed", "true");
    await expect(cyprus).toHaveAttribute("aria-pressed", "false");
    await expect(timeline.locator(".sf-pick-card")).toContainText("Osmanlı donanması ağır yenildi");
  }

  await page.goto("./#/topic?id=detail-236&mode=questions");
  const panel = page.getByRole("region", { name: "Bu konunun geçmiş ÖSYM soruları" });
  await panel.getByRole("combobox", { name: "Sınav", exact: true }).selectOption("AYT");
  await panel.getByRole("combobox", { name: "Yıl", exact: true }).selectOption("2023");
  const example = panel.locator(".past-exam-reference").filter({
    has: page.getByRole("heading", { name: ottomanSuccessionReference.title, exact: true }),
  });
  await expect(example).toHaveCount(1);
  await expect(example).toContainText("Kaynakla ilişkili özgün öğretim örneği");
  const visual = (name: string) => example.getByRole("figure", { name, exact: true }).getByRole("table");
  const given = visual("Sergideki iki olay kartı");
  await expect(given.getByRole("rowheader")).toHaveCount(2);
  await expectWholeWords(given);
  await expect(visual("İki ayrı kanıt sorusu")).not.toBeVisible();
  await example.getByText("İpucu", { exact: true }).press("Enter");
  await expect(visual("İki ayrı kanıt sorusu").getByRole("rowheader")).toHaveCount(2);
  await expectWholeWords(visual("İki ayrı kanıt sorusu"));

  const solution = visual("Kartları iki ayrı başlığa koy");
  await expect(solution).toHaveCount(0);
  await example.getByRole("button", { name: "Çözümü adım adım aç", exact: true }).press("Enter");
  await expect(visual("Başkent kaydını oku")).toBeVisible();
  await expectWholeWords(visual("Başkent kaydını oku"));
  const next = example.getByRole("button", { name: "Sonraki çözüm adımı", exact: true });
  await next.press("Enter");
  await expect(visual("Deniz kaydını oku")).toBeVisible();
  await expectWholeWords(visual("Deniz kaydını oku"));
  await expect(solution).toHaveCount(0);
  await next.press("Enter");
  await expect(solution.getByRole("cell", { name: "Roma siyasi mirası", exact: true })).toBeVisible();
  await expect(solution.getByRole("cell", { name: "Deniz gücü", exact: true })).toBeVisible();
  await expectWholeWords(solution);
  for (const table of [given, visual("İki ayrı kanıt sorusu"), solution]) {
    expect(await table.evaluate((node) => {
      const frame = node.closest(".guide-table")!;
      return frame.scrollWidth - frame.clientWidth;
    })).toBe(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await solution.screenshot({ path: info.outputPath("iki-ayri-kanit.png"), animations: "disabled" });
  await example.getByRole("button", { name: "Yeniden düşün", exact: true }).press("Enter");
  await expect(solution).toHaveCount(0);

  await example.getByText("Doğrulanmış sınav kaydı", { exact: true }).press("Enter");
  await expect(example).toContainText("Resmî cevap: A.");
  await expect(example.getByRole("link", { name: "Resmî kaynak kaydı (internet)" }))
    .toHaveAttribute("href", `${ottomanSuccessionBookletUrl}#page=11`);
  await expect(example.getByRole("link", { name: "Resmî cevap anahtarı (internet)" }))
    .toHaveAttribute("href", `${ottomanSuccessionBookletUrl}#page=50`);
  expect(learning(await storage(page))).toEqual(before);
});
