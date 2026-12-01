import { expect, test } from "@playwright/test";

test("Dikdörtgen ve Yamuk kartları resmî soru şeklinin bulunduğu sayfayı açar", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 820 });
  const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const links = patterns.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)", exact: true });
  await page.goto("./#/topic?id=topic-tyt-geo-paralelkenar-ozel-dortgenler-032&mode=questions");
  await expect(links.and(page.locator('a[href$="yks_tyt_2026_kitapcik_d350.pdf#page=35"]')).first()).toBeVisible();
  await page.goto("./#/topic?id=topic-tyt-geo-yamuk-deltoid-032&mode=questions");
  await expect(links.and(page.locator('a[href$="yks_tyt_2024_kitapcik_T24kt.pdf#page=36"]')).first()).toBeVisible();
});
