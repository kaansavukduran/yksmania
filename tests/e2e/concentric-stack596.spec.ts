import { expect, test } from "@playwright/test";
import { concentricStackTitle } from "../../src/learning/concentricStack";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows the 2024 source to a model that shows one hidden card offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const lesson = "tyt-mat-permutasyon-kaynak-032";
  await page.goto(`./#/lesson?id=${lesson}`);
  const source = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
  await expect(source).toBeVisible();
  const more = source.getByRole("button", { name: /^Tümünü göster/ });
  if (await more.isVisible()) await more.press("Enter");
  const official = source.locator(".osym-pattern").filter({ hasText: "2024 AYT · Matematik · 14. soru" });
  await expect(official.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=29");

  for (const [route, section] of [[`./#/lesson?id=${lesson}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${concentricStackTitle}"]`;
    const model = page.locator(scope);
    await expect(model.getByRole("img")).toHaveAccessibleName(/üstten görünen dört renkli halka/);
    await expect(model).toContainText("4 cm’lik kart, 6 cm’lik kartın altında kalır.");
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(model).toContainText("4 cm’lik kart, 10 cm’lik kartın altında kalır.");
    await expect(model).toContainText("Üstten görülen yarıçaplar 2, 6, 8, 10 cm.");
    await model.getByRole("slider", { name: /Gizlenen kartın yarıçapı/ }).press("End");
    await expect(model).toContainText("8 cm’lik kart, 10 cm’lik kartın altında kalır.");
    await expect(model).toContainText("Gizli kart için 1 farklı üst kart seçilebilir.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
