import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const sciencePages = [
  [2018, "detail-395", 14, 41, "2018/YKS/AYT_01072018.pdf"],
  [2019, "detail-451", 27, 44, "2019/YKS/TSK/ayt_yks_2019_web.pdf"],
  [2020, "detail-327", 40, 46, "2020/YKS/TSK/ayt_yks_2020.pdf"],
  [2021, "detail-403", 14, 41, "2021/YKS/TSK/ayt_yks_2021.pdf"],
  [2022, "detail-457", 27, 45, "2022/YKS/TSK/yks_2022_ayt.pdf"],
  [2023, "detail-283", 40, 48, "2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf"],
  [2024, "detail-403", 14, 41, "2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf"],
  [2025, "detail-456", 27, 45, "2025/YKS/TSK/yks_ayt_2025_kitapcik_st12.pdf"],
  [2026, "detail-344", 40, 48, "2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf"],
] as const;

test("finds each verified AYT Science booklet from the Physics, Chemistry or Biology lesson", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const initial = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [year, topic, question, physicalPage, file] of sciencePages) {
    await page.goto(`./#/topic?id=${topic}&mode=questions`);
    const panel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
    const more = panel.getByRole("button", { name: /^Tümünü göster/ });
    await expect(panel.locator(".osym-pattern").first()).toBeVisible();
    if (await more.isVisible()) await more.press("Enter");
    const record = panel.locator(".osym-pattern").filter({ hasText: `${year} AYT · Fen Bilimleri · ${question}. soru` });
    await expect(record).toHaveCount(1);
    await expect(record.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)" })).toHaveAttribute(
      "href", `https://dokuman.osym.gov.tr/pdfdokuman/${file}#page=${physicalPage}`,
    );
  }
  expect(learning(await storage(page))).toEqual(initial);
});
