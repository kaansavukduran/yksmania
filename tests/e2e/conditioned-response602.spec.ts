import { expect, test } from "@playwright/test";
import { conditioningTitle } from "../../src/learning/conditionedResponse";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the same sound before and after association in offline study", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=sinir-sistemi-omurilik");
  const sourcePanel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
  const all = sourcePanel.getByRole("button", { name: /^Tümünü göster/ });
  if (await all.isVisible()) await all.press("Enter");
  const source = sourcePanel.locator(".osym-pattern").filter({ hasText: "2018 AYT · Fen Bilimleri · 34. soru" });
  await expect(source).toContainText("Tarihsel");
  await expect(source.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=46");

  for (const [route, root] of [
    ["./#/lesson?id=sinir-sistemi-omurilik", ".guide-section"],
    ["./#/cheatsheets?topic=detail-289", ".cheat-section"],
  ] as const) {
    await page.goto(route);
    const scope = `${root} figure[data-section-figure="${conditioningTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("img")).toBeVisible();
    await expect(figure).toContainText("Besin bu tepkiyi eşleştirme olmadan ortaya çıkarır.");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(figure).toContainText("Bu ses tek başına başlangıçta gözlenen tepkiyi oluşturmaz.");
    await next.press("Enter");
    await next.press("Enter");
    await expect(figure).toContainText("Aynı ses tek başına artık tepki oluşturur.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("plays the learned response comparison alongside Aion’s original reflex exercise", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/academy?id=refleks-otobusunun-kisa-duragi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  await expect(page.getByRole("img", { name: /^Tek sinapslı örnekte sayılanları açıkça tanımla/ })).toBeVisible();
  const activity = page.locator(".academy-example").filter({ has: page.getByText(conditioningTitle, { exact: true }) });
  await activity.locator("summary").press("Enter");
  await expect(activity.getByRole("img")).toBeVisible();
  const before = learning(await storage(page));
  const next = activity.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(activity).toContainText("Bu ses tek başına başlangıçta gözlenen tepkiyi oluşturmaz.");
  expect(learning(await storage(page))).toEqual(before);
});
