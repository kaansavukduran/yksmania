import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const placements = [
  ["donusum-yansima-simetri", "detail-406", 2021, 38, "https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=36"],
  ["cemberin-analitigi", "detail-407", 2021, 39, "https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=36"],
  ["donusum-oteleme-donme", "detail-405", 2022, 32, "https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=34"],
] as const;

test("opens the older AYT geometry source pages and checks all three offline diagrams", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [lesson, ,year, question, url] of placements) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const panel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
    await expect(panel).toBeVisible();
    const more = panel.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    const item = panel.locator(".osym-pattern").filter({ hasText: `${year} AYT · Matematik · ${question}. soru` });
    await expect(item.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", url);
  }
  for (const type of ["lesson", "cheatsheets"] as const) {
    const section = type === "lesson" ? ".guide-section" : ".cheat-section";
    const path = (index: number) => `./#/${type}?${type === "lesson" ? `id=${placements[index][0]}` : `topic=${placements[index][1]}`}`;
    await page.goto(path(0));
    const mirrorScope = `${section} figure[data-section-figure="Aynanın geçtiği sabit noktadan olası görüntüleri bul"]`;
    const mirror = page.locator(mirrorScope);
    await expect(mirror).toContainText("Olası apsisler: 2,35 ve 7,65.");
    await mirror.getByRole("slider", { name: /A’nın yüksekliği/ }).press("ArrowRight");
    await expect(mirror).toContainText("Olası apsisler: 5.");
    await mirror.getByRole("slider", { name: /A’nın yüksekliği/ }).press("End");
    await expect(mirror).toContainText("Bu yükseklikte x ekseni üzerinde görüntü oluşmaz.");
    expect(await page.evaluate(svgLayoutAudit, { scope: mirrorScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    await page.goto(path(1));
    const circleScope = `${section} figure[data-section-figure="Eğim değişirken iki kesişim ile teğeti ayır"]`;
    const circle = page.locator(circleScope);
    const slope = circle.getByRole("slider", { name: /Doğrunun eğimi/ });
    await expect(circle).toContainText("Doğru çemberi iki noktada keser.");
    await slope.press("ArrowRight");
    await expect(circle).toContainText("Doğru çembere teğet.");
    await slope.press("ArrowRight");
    await expect(circle).toContainText("Ortak nokta yok.");
    expect(await page.evaluate(svgLayoutAudit, { scope: circleScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    await page.goto(path(2));
    const rayScope = `${section} figure[data-section-figure="Zıt yönlerde dönen iki ışının dikliğini sına"]`;
    const rays = page.locator(rayScope);
    await expect(rays).toContainText("Toplam dönüş 30° + 60° = 90°. Işınlar dik.");
    await rays.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(rays).toContainText("Toplam dönüş 120° + 150° = 270°. Işınlar dik.");
    await rays.getByRole("button", { name: "A 18° · B 36°", exact: true }).press("Enter");
    await expect(rays).toContainText("Işınlar dik değil.");
    expect(await page.evaluate(svgLayoutAudit, { scope: rayScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
