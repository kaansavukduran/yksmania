import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("nests two stepped pieces and calculates the new prism in both offline study views", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-geo-dik-prizmalar-032";
  await page.goto(`./#/lesson?id=${lesson}`);
  const linked = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
  await expect(linked).toBeVisible();
  const more = linked.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.press("Enter");
  const card = linked.locator(".osym-pattern").filter({ hasText: "2022 AYT · Matematik · 39. soru" });
  await expect(card.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=36");

  for (const [route, section] of [[`./#/lesson?id=${lesson}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"]] as const) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="İki eş basamaklı parçada dış yüzeyi yeniden hesapla"]`;
    const model = page.locator(scope);
    const next = model.getByRole("button", { name: "İleri", exact: true });
    await expect(model).toContainText("Hacim 1080 cm³.");
    await next.press("Enter");
    await expect(model).toContainText("İnce uç 3 cm. Kalın uç 6 cm.");
    await next.press("Enter");
    await expect(model).toContainText("Dış alan 696 cm².");
    await model.getByRole("button", { name: "Yükseklik 12 cm", exact: true }).press("Enter");
    await model.getByRole("slider", { name: /İlk prizmanın uzunluğu/ }).press("End");
    await expect(model).toContainText("Dış alan 1024 cm².");
    await expect(model).toContainText("İlk ve yeni hacim 1920 cm³.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }

  expect(learning(await storage(page))).toEqual(before);
});
