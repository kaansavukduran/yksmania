import { expect, test } from "@playwright/test";

test("AYT konu ekranları doğru yılın ve testin fiziksel ÖSYM sayfasına bağlanır", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 820 });
  const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const linkName = "ÖSYM’de soru sayfasını aç (internet)";

  for (const { topic, year, question, url } of [
    { topic: "detail-404", year: 2025, question: 31, url: "https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_ayt_2025_kitapcik_st12.pdf#page=34" },
    { topic: "detail-368", year: 2026, question: 3, url: "https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=39" },
  ]) {
    await page.goto(`./#/topic?id=${topic}&mode=questions`);
    const showAll = patterns.getByRole("button", { name: /Tümünü göster/ });
    if (await showAll.isVisible()) await showAll.click();
    const sameQuestion = patterns.getByRole("listitem").filter({
      has: page.locator(".osym-place").filter({ hasText: new RegExp(`${year} AYT · .* · ${question}[.] soru`) }),
    });
    await expect(sameQuestion.getByRole("link", { name: linkName, exact: true })).toHaveAttribute("href", url);
  }
});
