import { expect, test } from "@playwright/test";

test("Dik Prizmalar ve Silindir soruları kendi doğrulanmış kitapçık sayfalarını açar", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 820 });
  const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const links = patterns.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)", exact: true });
  await page.goto("./#/topic?id=topic-tyt-geo-dik-prizmalar-032&mode=questions");
  await expect(links.and(page.locator('a[href$="yks_tyt_2026_kitapcik_d350.pdf#page=36"]')).first()).toBeVisible();
  await page.goto("./#/topic?id=topic-tyt-geo-silindir-koni-kure-040&mode=questions");
  const earlier = links.and(page.locator('a[href$="TYT_01072018.pdf#page=33"]'));
  const all = patterns.getByRole("button", { name: /Tümünü göster/ });
  if (await all.isVisible()) await all.click();
  await expect(earlier).toBeVisible();
});
