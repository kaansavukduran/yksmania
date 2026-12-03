import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const records = [
  [2019, 30, "detail-478", "ayt_yks_2019_web.pdf#page=33"],
  [2020, 19, "detail-468", "ayt_yks_2020.pdf#page=29"],
  [2021, 24, "detail-478", "ayt_yks_2021.pdf#page=32"],
  [2022, 25, "detail-479", "yks_2022_ayt.pdf#page=32"],
] as const;

test("finds the verified physical page from a previously unlinked math row in each year", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [year, q, topic, sourcePage] of records) {
    await page.goto(`./#/topic?id=${topic}&mode=questions`);
    const panel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
    await expect(panel).toBeVisible();
    const all = panel.getByRole("button", { name: /^Tümünü göster/ });
    if (await all.isVisible()) await all.press("Enter");
    const row = panel.locator(".osym-pattern").filter({ hasText: `${year} AYT · Matematik · ${q}. soru` });
    await expect(row).toHaveCount(1);
    await expect(row.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)" })).toHaveAttribute("href", `https://dokuman.osym.gov.tr/pdfdokuman/${year}/YKS/TSK/${sourcePage}`);
  }
  expect(learning(await storage(page))).toEqual(before);
});
