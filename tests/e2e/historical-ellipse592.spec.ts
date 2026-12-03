import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the historic ellipse source and changes both focus distances offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  await page.goto("./#/lesson?id=cemberin-analitigi");
  const panel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
  await expect(panel).toBeVisible();
  const more = panel.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.press("Enter");
  const source = panel.locator(".osym-pattern").filter({ hasText: "2018 AYT · Matematik · 36. soru" });
  await expect(source).toContainText("Tarihsel konu");
  await expect(source.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=35");

  for (const [route, section] of [["./#/lesson?id=cemberin-analitigi", ".guide-section"], ["./#/cheatsheets?topic=detail-407", ".cheat-section"]] as const) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="Tarihsel elips sorusunda iki odak uzaklığını topla"]`;
    const model = page.locator(scope);
    await expect(model).toContainText("Uzun eksen 2a ≈ 8");
    await model.getByRole("button", { name: "Odak uzaklığı 0", exact: true }).press("Enter");
    await expect(model).toContainText("Yarı uzun eksen a ≈ 3, yarı kısa eksen b ≈ 3");
    await model.getByRole("slider", { name: /K’nın yüksekliği/ }).press("End");
    await expect(model).toContainText("Yarı uzun eksen a ≈ 5, yarı kısa eksen b ≈ 5");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
