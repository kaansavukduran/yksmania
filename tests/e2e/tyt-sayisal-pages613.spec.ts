import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const bookletPages = [
  [2020, "Temel Matematik", "detail-212", 28, 31, "2020/YKS/TSK/tyt_yks_2020.pdf"],
  [2021, "Fen Bilimleri", "detail-189", 14, 41, "2021/YKS/TSK/tyt_yks_2021.pdf"],
  [2022, "Fen Bilimleri", "detail-36", 20, 43, "2022/YKS/TSK/yks_2022_tyt.pdf"],
  [2023, "Temel Matematik", "detail-220", 28, 31, "2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf"],
  [2024, "Fen Bilimleri", "detail-187", 14, 40, "2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf"],
  [2025, "Fen Bilimleri", "detail-36", 20, 41, "2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf"],
  [2026, "Temel Matematik", "detail-210", 28, 33, "2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf"],
] as const;

test("opens the verified TYT Mathematics, Chemistry and Biology booklet pages from their lessons", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const initial = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [year, section, topic, question, physicalPage, file] of bookletPages) {
    await page.goto(`./#/topic?id=${topic}&mode=questions`);
    const panel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true })
      .and(page.locator(`[aria-labelledby="osym-TYT-${topic}"]`));
    await expect(panel).toBeVisible();
    const more = panel.getByRole("button", { name: /^Tümünü göster/ });
    if (await more.isVisible()) {
      await more.press("Enter");
      await expect(panel.getByRole("button", { name: "Daha az göster", exact: true })).toHaveAttribute("aria-expanded", "true");
    }
    const record = panel.locator(".osym-pattern").filter({ hasText: `${year} TYT · ${section} · ${question}. soru` });
    await expect(record).toHaveCount(1);
    await expect(record.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)" })).toHaveAttribute(
      "href", `https://dokuman.osym.gov.tr/pdfdokuman/${file}#page=${physicalPage}`,
    );
  }
  expect(learning(await storage(page))).toEqual(initial);
});
