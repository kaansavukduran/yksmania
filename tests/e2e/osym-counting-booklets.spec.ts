import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const reference = {
  2022: "https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf",
  2023: "https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf",
  2024: "https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf",
} as const;

const sections = [
  { route: "tyt-mat-kombinasyon-kaynak-034", title: "ÖSYM bu konuyu nasıl sordu?", rows: [[2022, 29, 32], [2023, 29, 31], [2023, 30, 31], [2024, 25, 32], [2024, 29, 33], [2024, 30, 34]] },
  { route: "tyt-mat-olasilik-kaynak-036", title: "ÖSYM bu konuyu nasıl sordu?", rows: [[2022, 30, 33], [2023, 30, 31], [2024, 30, 34]] },
  { route: "ayt-fonksiyonlar", title: "TYT’de bu konu daha önce nasıl soruldu?", rows: [[2023, 12, 26]] },
] as const;

test("opens verified booklet pages from counting, probability and historical function lessons", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const { route, title, rows } of sections) {
    await page.goto(`./#/lesson?id=${route}`);
    const panel = page.getByRole("region", { name: title, exact: true });
    await expect(panel).toBeVisible();
    const more = panel.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    for (const [year, question, physicalPage] of rows) {
      const item = panel.locator(".osym-pattern").filter({ hasText: `${year} TYT · Temel Matematik · ${question}. soru` });
      await expect(item).toHaveCount(1);
      await expect(item.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)", exact: true }))
        .toHaveAttribute("href", `${reference[year]}#page=${physicalPage}`);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
