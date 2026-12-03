import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the 2020 sensor source and changes the same two triangles offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-geo-dik-ucgen-031";
  await page.goto(`./#/lesson?id=${lesson}`);
  const panel = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
  await expect(panel).toBeVisible();
  const showAll = panel.getByRole("button", { name: /Tümünü göster/ });
  if (await showAll.isVisible()) await showAll.press("Enter");
  const source = panel.locator(".osym-pattern").filter({ hasText: "2020 AYT · Matematik · 31. soru" });
  await expect(source.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=32");

  for (const [route, section] of [[`./#/lesson?id=${lesson}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"]] as const) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="İki ölçümde değişmeyen dik kenarı bul"]`;
    const model = page.locator(scope);
    await expect(model).toContainText("69 cm ilerledikten sonra dik kalan 11 cm, eğik uzaklık 61 cm.");
    const slider = model.getByRole("slider", { name: /İlerlenen yol/ });
    await slider.press("Home");
    await expect(model).toContainText("10 cm ilerledikten sonra dik kalan 70 cm");
    await expect(model).toContainText("Ortak yatay kenar 60 cm. İlk eğik uzaklık 100 cm.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
