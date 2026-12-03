import { expect, test } from "@playwright/test";
import { primeRegionsTitle } from "../../src/learning/primeRegions";
import { oppositeSeatsTitle } from "../../src/learning/oppositeSeats";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

for (const [lesson, key, title, question, physicalPage] of [
  ["kumeler", "detail-222", primeRegionsTitle, 4, 26],
  ["tyt-mat-permutasyon-kaynak-032", "topic-tyt-mat-permutasyon-kaynak-032", oppositeSeatsTitle, 19, 30],
] as const) {
  test(`opens the 2019 source for ${lesson} and changes its model offline`, async ({ context, page }) => {
    await page.setViewportSize({ width: 320, height: 880 });
    await prepare(page, true);
    const before = learning(await storage(page));
    await context.setOffline(true);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await page.goto(`./#/lesson?id=${lesson}`);
    const panel = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
    await expect(panel).toBeVisible();
    const showAll = panel.getByRole("button", { name: /^Tümünü göster/ });
    if (await showAll.isVisible()) await showAll.press("Enter");
    const record = panel.locator(".osym-pattern").filter({ hasText: `2019 AYT · Matematik · ${question}. soru` });
    await expect(record.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", `https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=${physicalPage}`);

    for (const [route, section] of [[`./#/lesson?id=${lesson}`, ".guide-section"], [`./#/cheatsheets?topic=${key}`, ".cheat-section"]]) {
      await page.goto(route);
      const scope = `${section} figure[data-section-figure="${title}"]`;
      const model = page.locator(scope);
      const next = model.getByRole("button", { name: "İleri", exact: true });
      await expect(model.getByRole("img")).toBeVisible();
      if (question === 4) {
        await expect(model).toContainText("12, A, B kümelerinde.");
        await next.press("Enter");
        await next.press("Enter");
        await expect(model).toContainText("15, A, C kümelerinde.");
        await next.press("Enter");
        await next.press("Enter");
        await expect(model).toContainText("30, A, B, C kümelerinde.");
      } else {
        await expect(model).toContainText("1 ile 2 numaralı koltuklar: yan yana.");
        await next.press("Enter");
        await expect(model).toContainText("1 ile 5 numaralı koltuklar: karşı karşıya.");
        await next.press("Enter");
        await expect(model).toContainText("1 ile 6 numaralı koltuklar: uygun.");
        await expect(model).toContainText("25.920 düzen var");
      }
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
    expect(learning(await storage(page))).toEqual(before);
  });
}
