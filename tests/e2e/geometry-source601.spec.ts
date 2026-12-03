import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const rows = [
  ["topic-tyt-geo-acilar-kaynak-pekitirme-032", 31, "D", "Eş dönüş aralıkları ve dik köşe"],
  ["topic-tyt-geo-ucgende-acilar-031", 32, "E", "Paralellikle taşınan taban açısı"],
] as const;

test("lists both 2024 diagrams under their lessons and preserves each worked source card", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [topic, q, answer, title] of rows) {
    await page.goto(`./#/topic?id=${topic}&mode=questions`);
    const panel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
    await expect(panel).toBeVisible();
    const all = panel.getByRole("button", { name: /^Tümünü göster/ });
    if (await all.isVisible()) await all.press("Enter");
    const listed = panel.locator(".osym-pattern").filter({ hasText: `2024 TYT · Temel Matematik · ${q}. soru` });
    await expect(listed).toHaveCount(1);
    const listedSource = listed.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ });
    await expect(listedSource).toHaveAttribute("href", /2024.*#page=34$/);

    const card = page.locator(".past-exam-reference").filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    await expect(card).toHaveCount(1);
    await expect(card.getByRole("img").first()).toBeVisible();
    await card.getByRole("button", { name: "Çözümü adım adım aç" }).press("Enter");
    await expect(card.getByRole("button", { name: "Sonraki çözüm adımı" })).toBeVisible();
    await card.getByText("Doğrulanmış sınav kaydı", { exact: true }).click();
    await expect(card).toContainText(`Resmî cevap: ${answer}. Soru sayfası 34, cevap kaynağı sayfa 43.`);
    await expect(card.getByRole("link", { name: "Resmî kaynak kaydı (internet)" })).toHaveAttribute("href", (await listedSource.getAttribute("href"))!);
  }
  expect(learning(await storage(page))).toEqual(before);
});
