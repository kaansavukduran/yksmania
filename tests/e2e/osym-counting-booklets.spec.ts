import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const reference = {
  2018: "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf",
  2020: "https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf",
  2021: "https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf",
  2022: "https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf",
  2023: "https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf",
  2024: "https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf",
  2025: "https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf",
} as const;

const sections = [
  { route: "tyt-mat-permutasyon-kaynak-032", title: "ÖSYM bu konuyu nasıl sordu?", rows: [[2020, 29, 32], [2020, 30, 32]] },
  { route: "tyt-mat-kombinasyon-kaynak-034", title: "ÖSYM bu konuyu nasıl sordu?", rows: [[2021, 29, 34], [2021, 30, 35], [2022, 29, 32], [2023, 29, 31], [2023, 30, 31], [2024, 25, 32], [2024, 29, 33], [2024, 30, 34]] },
  { route: "tyt-mat-olasilik-kaynak-036", title: "ÖSYM bu konuyu nasıl sordu?", rows: [[2020, 30, 32], [2021, 30, 35], [2022, 30, 33], [2023, 30, 31], [2024, 30, 34]] },
  { route: "sayi-problemleri", title: "ÖSYM bu konuyu nasıl sordu?", rows: [[2022, 26, 31], [2022, 28, 32], [2025, 9, 26], [2025, 20, 29], [2025, 25, 31], [2025, 26, 31], [2025, 28, 32]] },
  { route: "ayt-fonksiyonlar", title: "TYT’de bu konu daha önce nasıl soruldu?", rows: [[2018, 15, 25], [2020, 13, 27], [2020, 14, 27], [2022, 12, 28], [2023, 12, 26]] },
  { route: "ayt-polinomlar", title: "TYT’de bu konu daha önce nasıl soruldu?", rows: [[2018, 15, 25]] },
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
