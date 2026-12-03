import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const questionPages = [
  [2020, 16, "2020/YKS/TSK/tyt_yks_2020.pdf"],
  [2021, 17, "2021/YKS/TSK/tyt_yks_2021.pdf"],
  [2022, 16, "2022/YKS/TSK/yks_2022_tyt.pdf"],
  [2023, 15, "2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf"],
  [2024, 15, "2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf"],
  [2025, 16, "2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf"],
  [2026, 16, "2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf"],
] as const;

test("opens the actual end page of each TYT Turkish booklet from the paragraph lesson", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  await page.goto("./#/topic?id=detail-280&mode=questions");
  const panel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
  await expect(panel).toBeVisible();
  await panel.getByRole("button", { name: /^Tümünü göster/ }).press("Enter");
  for (const [year, physical, file] of questionPages) {
    const row = panel.locator(".osym-pattern").filter({ hasText: `${year} TYT · Türkçe · 40. soru` });
    await expect(row).toHaveCount(1);
    await expect(row.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)" })).toHaveAttribute(
      "href", `https://dokuman.osym.gov.tr/pdfdokuman/${file}#page=${physical}`,
    );
  }
  expect(learning(await storage(page))).toEqual(before);
});
