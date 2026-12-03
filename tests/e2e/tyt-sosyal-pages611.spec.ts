import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const geographyPages = [
  [2020, "detail-40", 18, "2020/YKS/TSK/tyt_yks_2020.pdf"],
  [2021, "detail-74", 19, "2021/YKS/TSK/tyt_yks_2021.pdf"],
  [2022, "detail-76", 18, "2022/YKS/TSK/yks_2022_tyt.pdf"],
  [2023, "detail-45", 17, "2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf"],
  [2024, "detail-40", 17, "2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf"],
  [2025, "detail-41", 18, "2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf"],
  [2026, "detail-44", 18, "2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf"],
] as const;

test("finds each verified Social Sciences booklet page from the relevant geography lesson", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const initial = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [year, topic, physicalPage, file] of geographyPages) {
    await page.goto(`./#/topic?id=${topic}&mode=questions`);
    const panel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
    const more = panel.getByRole("button", { name: /^Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    const record = panel.locator(".osym-pattern").filter({ hasText: `${year} TYT · Sosyal Bilimler · 6. soru` });
    await expect(record).toHaveCount(1);
    await expect(record.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)" })).toHaveAttribute(
      "href", `https://dokuman.osym.gov.tr/pdfdokuman/${file}#page=${physicalPage}`,
    );
  }
  expect(learning(await storage(page))).toEqual(initial);
});
