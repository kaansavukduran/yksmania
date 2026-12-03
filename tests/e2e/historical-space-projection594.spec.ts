import { expect, test } from "@playwright/test";
import { spaceProjectionTitle } from "../../src/learning/historicalSpaceProjection";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("unfolds an old space projection problem into two right triangles offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const lessonId = "tyt-geo-dik-prizmalar-032";
  await page.goto(`./#/lesson?id=${lessonId}`);
  const panel = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
  await expect(panel).toBeVisible();
  const showAll = panel.getByRole("button", { name: /^Tümünü göster/ });
  if (await showAll.isVisible()) await showAll.press("Enter");
  const historical = panel.locator(".osym-pattern").filter({ hasText: "2018 AYT · Matematik · 40. soru" });
  await expect(historical).toContainText("Tarihsel");
  await expect(historical.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=36");
  for (const [route, section] of [[`./#/lesson?id=${lessonId}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${lessonId}`, ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${spaceProjectionTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("|PA| · |PB| = 45 birim².");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("Dik üçgenleri aç");
    await figure.getByRole("slider", { name: /Düzleme yükseklik/ }).press("End");
    await expect(figure).toContainText("OA = OB = 3 birim. PO = 8 birim.");
    await expect(figure).toContainText("|PA| · |PB| = 73 birim².");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
