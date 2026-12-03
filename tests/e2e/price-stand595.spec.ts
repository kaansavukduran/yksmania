import { expect, test } from "@playwright/test";
import { priceStandTitle } from "../../src/learning/priceStand";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const lesson = "tyt-mat-permutasyon-kaynak-032";

test("links the 2023 market question and counts arrangements offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto(`./#/lesson?id=${lesson}`);
  const source = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
  await expect(source).toBeVisible();
  const more = source.getByRole("button", { name: /^Tümünü göster/ });
  if (await more.isVisible()) await more.press("Enter");
  const official = source.locator(".osym-pattern").filter({ hasText: "2023 AYT · Matematik · 13. soru" });
  await expect(official.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=28");

  for (const [route, section] of [[`./#/lesson?id=${lesson}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${priceStandTitle}"]`;
    const model = page.locator(scope);
    await expect(model.getByRole("img")).toHaveAccessibleName(/Arka ortadaki 22 TL sabit/);
    await expect(model).toContainText("Sol 6 < 14, orta 10 < 22, sağ 18 < 26 TL.");
    await model.getByRole("slider", { name: /Ön orta ürün/ }).press("End");
    await expect(model).toContainText("Sol 6 < 10, orta 18 < 22, sağ 14 < 26 TL.");
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(model).toContainText("Sol 6 < 14, orta 18 < 22, sağ 10 < 26 TL.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("lets Aion compare the same allowed layouts without scoring exploration", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/academy?id=sirali-sahne-biletleri");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  const activity = page.locator(".academy-example").filter({ has: page.getByText(priceStandTitle, { exact: true }) });
  await activity.locator("summary").press("Enter");
  await expect(activity.getByRole("img")).toBeVisible();
  const before = learning(await storage(page));
  await activity.getByRole("slider", { name: /Ön orta ürün/ }).press("End");
  await expect(activity).toContainText("orta 18 < 22");
  await expect(activity).toContainText("4 × 6 = 24");
  expect(learning(await storage(page))).toEqual(before);
});
