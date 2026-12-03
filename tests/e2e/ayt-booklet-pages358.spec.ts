import { expect, test } from "@playwright/test";

test("Eski AYT Fen kaynakları doğru ders ve sınav başlığı altında fiziksel sayfayı açar", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("./#/lesson?id=denklemli-miktar-gecisi");
  const shared = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?" });
  const first = "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=42";
  await expect(shared.locator(`a[href="${first}"]`)).toBeVisible();
  await expect(page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" }).locator(`a[href="${first}"]`)).toHaveCount(0);
  await page.goto("./#/lesson?id=endokrin-hipotalamus");
  const direct = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const url = "https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=45";
  const all = direct.getByRole("button", { name: /Tümünü göster/ });
  if (await all.isVisible()) await all.click();
  await expect(direct.locator(`a[href="${url}"]`)).toBeVisible();
});

test("AYT konu ekranları doğru yılın ve testin fiziksel ÖSYM sayfasına bağlanır", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 820 });
  const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const linkName = "ÖSYM’de soru sayfasını aç (internet)";

  for (const { topic, year, question, url } of [
    { topic: "detail-363", year: 2023, question: 3, url: "https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=38" },
    { topic: "detail-404", year: 2024, question: 35, url: "https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=35" },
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

test("AYT sıklık haritası ortak çember konusuna götürür ve sınavların sayımını ayrı tutar", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("./#/courses");
  await page.getByRole("button", { name: "AYT", exact: true }).click();
  const geometry = page.locator(".subject-panel").filter({ has: page.getByRole("heading", { name: /Geometri/ }) });
  await geometry.locator(".subject-header").click();
  await geometry.getByText("ÖSYM sıklık haritası", { exact: true }).click();
  const heatmap = geometry.getByRole("region", { name: "ÖSYM sıklık haritası" });
  await heatmap.getByRole("button", { name: "Çemberin elemanları ve açılar", exact: true }).click();
  const record = heatmap.locator(".osym-pattern").filter({ hasText: "2026 AYT · Matematik · 34. soru" });
  const bridge = record.getByRole("link", { name: /Ortak konuyu çalış · Çember/ });
  await expect(bridge).toHaveAttribute("href", "#/topic?id=topic-tyt-geo-cember-aci-040");
  await bridge.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#\/topic\?id=topic-tyt-geo-cember-aci-040/);
  await expect(page.getByRole("heading", { name: "Çemberde açı, kiriş ve teğet", exact: true, level: 1 })).toBeVisible();

  const tyt = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const ayt = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?" });
  await expect(tyt.locator(".osym-place").first()).toContainText("TYT");
  await expect(tyt.locator(".osym-place").filter({ hasText: " AYT " })).toHaveCount(0);
  await expect(ayt.locator(".osym-place")).toHaveCount(4);
  const all = ayt.getByRole("button", { name: "Tümünü göster (8)", exact: true });
  await all.press("Enter");
  await expect(ayt.locator(".osym-place")).toHaveCount(8);
  await expect(ayt.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)" }).first()).toHaveAttribute("href", /2026.*#page=36$/);
  await expect(ayt.getByRole("link", { name: /Ortak konuyu çalış · Çember/ })).toHaveCount(0);
  await page.goto("./#/topic?id=topic-tyt-geo-cember-aci-040&mode=questions");
  if (await all.isVisible()) await all.press("Enter");
  await expect(ayt.locator(".osym-place")).toHaveCount(8);
});

test("AYT temel matematik kayıtları Kümeler dersinde kendi sayfalarıyla açılır", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("./#/topic?id=detail-222");
  await expect(page.getByRole("heading", { name: "Kümeler: elemandan Venn hesabına", exact: true, level: 1 })).toBeVisible();
  const ayt = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?" });
  await expect(ayt.locator(".osym-place")).toHaveCount(4);
  await ayt.getByRole("button", { name: "Tümünü göster (6)", exact: true }).press("Enter");
  await expect(ayt.locator(".osym-place")).toHaveCount(6);
  const links = ayt.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)" });
  for (const [index, pageUrl] of [
    "https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=30",
    "https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_ayt_2025_kitapcik_st12.pdf#page=28",
    "https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=28",
    "https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=26",
    "https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=26",
    "https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=30",
  ].entries()) {
    await expect(links.nth(index)).toHaveAttribute("href", pageUrl);
  }
  const tyt = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  await expect(tyt.locator(".osym-place").first()).toContainText("TYT");
});
