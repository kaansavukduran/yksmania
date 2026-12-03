import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the genuine geometry source and compares triangle area cuts offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-geo-eslik-benzerlik-031";
  await page.goto(`./#/lesson?id=${lesson}`);
  const panel = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
  await expect(panel).toBeVisible();
  const showAll = panel.getByRole("button", { name: /Tümünü göster/ });
  if (await showAll.isVisible()) await showAll.press("Enter");
  const source = panel.locator(".osym-pattern").filter({ hasText: "2023 AYT · Matematik · 32. soru" });
  await expect(source.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=33");

  for (const [route, section] of [[`./#/lesson?id=${lesson}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"]] as const) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="Eşit yükseklik ile eşit alanı karşılaştır"]`;
    const model = page.locator(scope);
    await expect(model).toContainText("Yukarıdan aşağıya alan payları: 1/16, 3/16, 5/16, 7/16.");
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(model).toContainText("Yukarıdan aşağıya alan payları: 1/4, 1/4, 1/4, 1/4.");
    const slider = model.getByRole("slider", { name: /Şerit sayısı/ });
    await slider.press("End");
    await expect(model).toContainText("Yukarıdan aşağıya alan payları: 1/5, 1/5, 1/5, 1/5, 1/5.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
